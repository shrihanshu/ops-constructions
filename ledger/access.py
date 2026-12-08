"""Local accounts, expiring sessions, and one-time owner enrollment."""
import hashlib
import hmac
import os
import re
import secrets
import sqlite3
import time
from http.cookies import SimpleCookie, CookieError


def password_hash(password, salt):
    return hashlib.scrypt(password.encode(), salt=salt, n=2**17, r=8, p=1,
                          maxmem=180*1024*1024, dklen=32)


class Access:
    def __init__(self, ledger_path):
        folder = ledger_path.parent / (ledger_path.name + ".access")
        folder.mkdir(mode=0o700, exist_ok=True)
        self.code_file = folder / "owner-setup.txt"
        self.db = sqlite3.connect(folder / "accounts.sqlite")
        self.db.row_factory = sqlite3.Row
        self.db.executescript("""
            CREATE TABLE IF NOT EXISTS users(name TEXT PRIMARY KEY, salt BLOB, hash BLOB, owner INTEGER, active INTEGER);
            CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, name TEXT, expires INTEGER);
            CREATE TABLE IF NOT EXISTS failures(at INTEGER);
        """)
        if self.needs_owner() and not self.code_file.exists():
            with os.fdopen(os.open(self.code_file, os.O_CREAT | os.O_EXCL | os.O_WRONLY, 0o600), "w") as f:
                f.write(secrets.token_urlsafe(24)+"\n")

    def needs_owner(self):
        return self.db.execute("SELECT 1 FROM users LIMIT 1").fetchone() is None

    def session_digest(self, headers):
        cookie = SimpleCookie()
        try:
            cookie.load(headers.get("Cookie", ""))
        except CookieError:
            return ""
        token = cookie.get("ops_session")
        return hashlib.sha256(token.value.encode()).hexdigest() if token else ""

    def user(self, headers):
        return self.db.execute("""SELECT u.name,u.owner FROM sessions s JOIN users u ON s.name=u.name
            WHERE s.token=? AND s.expires>? AND u.active=1""",(self.session_digest(headers),time.time())).fetchone()

    def create(self, data, owner=False):
        name = str(data.get("name","")).strip().lower()
        password = data.get("password","")
        if not re.fullmatch(r"[a-z0-9._-]{2,60}",name):
            raise ValueError("Use 2–60 letters, numbers, dots, hyphens or underscores for the username.")
        if not isinstance(password,str) or not 15 <= len(password) <= 256:
            raise ValueError("Choose a password of 15–256 characters.")
        salt = secrets.token_bytes(16)
        with self.db:
            if self.db.execute("SELECT 1 FROM users WHERE name=?",(name,)).fetchone():
                raise ValueError("Username already exists.")
            self.db.execute("INSERT INTO users VALUES(?,?,?,?,1)",(name,salt,password_hash(password,salt),owner))
        return name

    def login(self, data, setup=False):
        now=int(time.time())
        with self.db:
            self.db.execute("DELETE FROM failures WHERE at<?",(now-300,))
        if self.db.execute("SELECT count(*) FROM failures").fetchone()[0]>=10:
            raise ValueError("Too many attempts. Try again in five minutes.")
        if setup:
            if not self.needs_owner(): raise ValueError("Owner already configured.")
            if hmac.compare_digest(str(data.get("code","")).strip().encode(),self.code_file.read_bytes().strip()):
                name=self.create(data,owner=True)
                self.code_file.unlink(missing_ok=True)
                return self.issue(name)
        else:
            name=str(data.get("name","")).strip().lower()
            row=self.db.execute("SELECT * FROM users WHERE name=?",(name,)).fetchone()
            password=data.get("password","")
            if isinstance(password,str) and len(password)<=256:
                check=password_hash(password,row["salt"] if row else bytes(16))
                if row and row["active"] and hmac.compare_digest(check,row["hash"]):
                    return self.issue(name)
        with self.db: self.db.execute("INSERT INTO failures VALUES(?)",(now,))
        raise ValueError("Sign-in details were not accepted.")

    def issue(self,name):
        token=secrets.token_urlsafe(32)
        with self.db:
            self.db.execute("DELETE FROM sessions WHERE expires<=?",(time.time(),))
            self.db.execute("INSERT INTO sessions VALUES(?,?,?)",(hashlib.sha256(token.encode()).hexdigest(),name,int(time.time())+8*3600))
        return token

    def logout(self,headers):
        with self.db: self.db.execute("DELETE FROM sessions WHERE token=?",(self.session_digest(headers),))

    def members(self):
        return [dict(r) for r in self.db.execute("SELECT name,active FROM users WHERE owner=0 ORDER BY name")]

    def disable(self,name):
        with self.db:
            if not self.db.execute("UPDATE users SET active=0 WHERE name=? AND owner=0",(name,)).rowcount:
                raise ValueError("Choose a staff account.")
            self.db.execute("DELETE FROM sessions WHERE name=?",(name,))
