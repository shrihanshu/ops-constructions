"""Local trip ledger. Run with Python 3 and openpyxl installed."""
import base64
import hashlib
import io
import json
import os
import sqlite3
from datetime import date
from decimal import Decimal, ROUND_HALF_UP
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import urlsplit, parse_qs
from access import Access
import assistant
from workbook_import import ingest
from openpyxl import Workbook, load_workbook

ROOT = Path(__file__).resolve().parent
DB = Path(os.environ.get("LEDGER_DB", Path.home() / ".ops-constructions" / "ledger.sqlite"))
DB.parent.mkdir(parents=True, exist_ok=True)
SIGNATURE = DB.parent / "invoice-signature.png"
access = Access(DB)
db = sqlite3.connect(DB)
db.row_factory = sqlite3.Row
db.executescript("""
CREATE TABLE IF NOT EXISTS invoice_signatures(hash TEXT PRIMARY KEY, image BLOB NOT NULL);
CREATE TABLE IF NOT EXISTS invoices(id INTEGER PRIMARY KEY, trip INTEGER UNIQUE NOT NULL, snapshot TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS trips(id INTEGER PRIMARY KEY, data TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS payments(id INTEGER PRIMARY KEY, trip INTEGER, side TEXT, amount INTEGER, day TEXT, account TEXT, ref TEXT);
CREATE TABLE IF NOT EXISTS images(id INTEGER PRIMARY KEY,trip INTEGER,label TEXT,mime TEXT,bytes BLOB);
CREATE TABLE IF NOT EXISTS uploads(hash TEXT PRIMARY KEY, name TEXT, content BLOB, issue TEXT DEFAULT '');
CREATE TABLE IF NOT EXISTS imports(hash TEXT PRIMARY KEY);
CREATE TABLE IF NOT EXISTS checks(id INTEGER PRIMARY KEY, account TEXT, day TEXT, opening INTEGER, counted INTEGER);
""")

def number(value, maximum=10**10):
    n = Decimal(str(value))
    if not n.is_finite() or not 0 <= n <= maximum:
        raise ValueError("Enter a valid positive number or zero.")
    return n

def rounded(n, step):
    return n.quantize(Decimal(step), rounding=ROUND_HALF_UP)

def cents(n):
    return int(rounded(n * 100, "1"))

def trip(d):
    date.fromisoformat(d["day"])
    if not d["vehicle"].strip():
        raise ValueError("Vehicle number is required.")
    net = number(d["net"])
    moisture = number(d["moisture"], 100)
    weight = number(d["weight"]) if str(d.get("weight","")).strip() else rounded(net*(1-moisture/100), ".001")
    d["weight"] = str(weight)
    for side in ("buy","sell"):
        rate = d.get(side+"Rate","")
        d[side] = cents(weight*number(rate)) if rate != "" else None
        if d.get(side+"Due"):
            date.fromisoformat(d[side+"Due"])
    if d["buy"] is None and d["sell"] is None:
        raise ValueError("Enter a buy or sell rate.")
    return d

def state():
    trips = [dict(json.loads(r["data"]),id=r["id"]) for r in db.execute("SELECT * FROM trips ORDER BY id DESC")]
    return dict(invoices=[dict(r) for r in db.execute("SELECT id,trip FROM invoices")], groq=assistant.configured(), uploads=[dict(r) for r in db.execute("SELECT hash,name,issue FROM uploads ORDER BY rowid DESC")], trips=trips, payments=rows("payments"), images=[dict(r) for r in db.execute("SELECT id,trip,label FROM images")], checks=rows("checks"))

def rows(table):
    return [dict(r) for r in db.execute("SELECT * FROM "+table+" ORDER BY id DESC")]

def import_rows(raw):
    book = load_workbook(io.BytesIO(raw),read_only=True,data_only=True)
    result={}
    for side in ("buy","sell"):
        for row in list(book[side.upper()].values)[2:]:
            if row[0] in (None,"GRAND TOTAL"): continue
            day = row[1].strftime("%Y-%m-%d")
            key=(day,str(row[2]),str(row[3]))
            group=result.setdefault(key,[])
            matches=[item for item in group if side+"Rate" not in item]
            if len(group)>1 or (group and not matches):
                raise ValueError("Repeated vehicle/date/weight needs manual trip matching. Import each verified trip separately.")
            d=matches[0] if matches else {}
            if not matches: group.append(d)
            idx=8 if side=="buy" else 7
            d.update(day=day,vehicle=str(row[2]),weight=str(row[3]),net=str(row[idx]),moisture=str(row[idx+1] or 0))
            d[side+"Rate"]=str(row[4])
            d[side+"Unknown"]=row[6] is None
            if row[6] is not None: d[side+"Paid"]=cents(number(row[6]))
            if side=="sell": d["receipt"]=str(row[10] or "")
            else: d["method"]=str(row[7] or "Unspecified")
    return [trip(g[0]) for g in result.values()]

def save_image(d,i):
    if not d.get("image"): return
    raw=base64.b64decode(d["image"],validate=True)
    mime="image/png" if raw.startswith(b"\x89PNG\r\n\x1a\n") else "image/jpeg" if raw.startswith(b"\xff\xd8\xff") else ""
    if not mime or len(raw)>5_000_000: raise ValueError("Choose a PNG or JPEG under 5 MB.")
    db.execute("INSERT INTO images VALUES(NULL,?,?,?,?)",(i,d.get("label","Slip"),mime,raw))

def attach_signature(snapshot):
    if snapshot.get("signatory", "").strip().casefold() not in ("", "anurag singh"):
        raise ValueError("The saved signature belongs to Anurag Singh.")
    if not SIGNATURE.exists():
        raise ValueError("The saved signature is unavailable.")
    image = SIGNATURE.read_bytes()
    snapshot["signatory"] = "Anurag Singh"
    snapshot["signatureHash"] = hashlib.sha256(image).hexdigest()
    db.execute("INSERT OR IGNORE INTO invoice_signatures VALUES(?,?)", (snapshot["signatureHash"], image))

def apply(action,d):
    if action == "sign-invoice":
        ident = int(d["id"])
        row = db.execute("SELECT snapshot FROM invoices WHERE id=?", (ident,)).fetchone()
        if not row:
            raise ValueError("Invoice not found.")
        snapshot = json.loads(row[0])
        if not snapshot.get("signatureHash"):
            attach_signature(snapshot)
            db.execute("UPDATE invoices SET snapshot=? WHERE id=?", (json.dumps(snapshot), ident))
        return {"id": ident}
    if action == "invoice":
        ident=int(d["trip"])
        existing=db.execute("SELECT id FROM invoices WHERE trip=?", (ident,)).fetchone()
        if existing: return {"id":existing[0]}
        row=db.execute("SELECT data FROM trips WHERE id=?", (ident,)).fetchone()
        if not row: raise ValueError("Unknown trip.")
        sale=json.loads(row[0])
        if sale.get("sell") is None: raise ValueError("Record a sale first.")
        seller=d["seller"].strip()
        buyer=d["buyer"].strip()
        if not seller or not buyer: raise ValueError("Enter seller and buyer names.")
        issued=date.fromisoformat(d["issued"]).isoformat()
        snapshot=dict(seller=seller,buyer=buyer,issued=issued,trip=ident,
                      day=sale["day"],vehicle=sale["vehicle"],material=sale.get("material") or "Red sand",
                      weight=sale["weight"],rate=sale["sellRate"],amount=sale["sell"],receipt=sale.get("receipt",""))
        for key in ("sellerAddress", "sellerGST", "buyerAddress", "buyerGST", "description",
                    "hsn", "signatory", "accountName", "accountNo", "ifsc", "bank", "branch"):
            snapshot[key] = d.get(key, "").strip()
        if d.get("due"):
            snapshot["due"] = date.fromisoformat(d["due"]).isoformat()
            if snapshot["due"] < issued:
                raise ValueError("Due date must be on or after the invoice date.")
        # The recorded sale is the amount owed. Extract included GST in paise.
        if d.get("gst"):
            rate = number(d["gst"], 100)
            snapshot["gst"] = str(rate)
            snapshot["tax"] = int(rounded(Decimal(sale["sell"]) * rate / (100 + rate), "1"))
        if d.get("includeSignature"):
            attach_signature(snapshot)
        result=db.execute("INSERT INTO invoices(trip,snapshot) VALUES(?,?)",(ident,json.dumps(snapshot)))
        return {"id":result.lastrowid}
    if action == "configure_ai": return assistant.configure(d.get("key"))
    if action == "assistant": return assistant.plan(d.get("question"))
    if action == "classify":
        row=db.execute("SELECT * FROM uploads WHERE hash=?",(d["hash"],)).fetchone()
        if not row or not row["issue"].startswith("Choose Buy"): raise ValueError("Workbook is already classified.")
        ingest(db,row["content"],row["name"],row["hash"],d["side"])
        return state()
    if action == "upload":
        raw = base64.b64decode(d["file"], validate=True)
        name = Path(d["name"]).name
        if not raw or not name.lower().endswith(".xlsx"):
            raise ValueError("Choose a non-empty .xlsx workbook.")
        digest = hashlib.sha256(raw).hexdigest()
        db.execute("INSERT OR IGNORE INTO uploads(hash,name,content) VALUES(?,?,?)", (digest,name,raw))
        if not db.execute("SELECT 1 FROM imports WHERE hash=?", (digest,)).fetchone():
            db.execute("SAVEPOINT transactions")
            try:
                ingest(db,raw,name,digest)
            except Exception as err:
                db.execute("ROLLBACK TO transactions")
                db.execute("UPDATE uploads SET issue=? WHERE hash=?", (str(err) or "Unrecognized format",digest))
            finally:
                db.execute("RELEASE transactions")
        return state()
    if action in ("preview","import"):
        raw=base64.b64decode(d["file"],validate=True)
        digest=hashlib.sha256(raw).hexdigest()
        entries=import_rows(raw)
        if not entries: raise ValueError("No transaction rows found.")
        if action=="preview": return entries
        db.execute("INSERT INTO imports VALUES(?)",(digest,))
        for e in entries:
            i=db.execute("INSERT INTO trips(data) VALUES(?)",(json.dumps(e),)).lastrowid
            for side in ("buy","sell"):
                if e.get(side+"Paid"):
                    db.execute("INSERT INTO payments VALUES(NULL,?,?,?,?,?,?)",(i,side,e[side+"Paid"],e["day"],e.get("method","Unspecified") if side=="buy" else "Unspecified","Workbook"))
    elif action=="check":
        date.fromisoformat(d["day"])
        db.execute("INSERT INTO checks VALUES(NULL,?,?,?,?)",(d["account"],d["day"],cents(number(d["opening"])),cents(number(d["counted"]))))
    elif action=="trip":
        image=d.pop("image","")
        i=d.pop("id",None)
        t=trip(d)
        if i:
            if not db.execute("UPDATE trips SET data=? WHERE id=?",(json.dumps(t),i)).rowcount: raise ValueError("Unknown trip.")
        else: i=db.execute("INSERT INTO trips(data) VALUES(?)",(json.dumps(t),)).lastrowid
        save_image({"image":image,"label":"Trip slip"},i)
    elif action=="payment":
        i=int(d["trip"])
        t=json.loads(db.execute("SELECT data FROM trips WHERE id=?",(i,)).fetchone()[0])
        side=d["side"]
        if side not in ("buy","sell") or t.get(side) is None: raise ValueError("Record the corresponding purchase or sale first.")
        date.fromisoformat(d["day"])
        amount=cents(number(d["amount"]))
        if amount<=0: raise ValueError("Payment must be at least one paisa.")
        p=db.execute("INSERT INTO payments VALUES(NULL,?,?,?,?,?,?)",(i,side,amount,d["day"],d["account"],d.get("ref",""))).lastrowid
        save_image(dict(d,label=f"Payment #{p}"),i)
    else: raise ValueError("Unknown action.")
    return state()

class Handler(BaseHTTPRequestHandler):
    def send(self,raw,mime,code=200):
        self.send_response(code)
        self.send_header("Content-Type",mime)
        self.send_header("X-Content-Type-Options","nosniff")
        self.send_header("Cache-Control","no-store")
        self.send_header("X-Frame-Options","DENY")
        if getattr(self,"session_cookie",None):
            self.send_header("Set-Cookie",self.session_cookie+("; Secure" if os.getenv("LEDGER_PUBLIC_HOST") else ""))
        self.end_headers()
        self.wfile.write(raw)

    def local_host(self):
        if os.getenv("LEDGER_PUBLIC_HOST"):
            return self.headers.get("Host")==os.environ["LEDGER_PUBLIC_HOST"]
        return self.headers.get("Host") in {f"127.0.0.1:{self.server.server_port}",f"localhost:{self.server.server_port}"}

    def auth_error(self,code):
        return self.send(json.dumps({"error":"Sign in required." if code==401 else "Access denied."}).encode(),"application/json",code)

    def do_GET(self):
        if not self.local_host(): return self.auth_error(403)
        path=urlsplit(self.path).path
        if path in {"/icons/"+name+".png" for name in ("trips","alerts","party","cash","book","assistant","receive","pay","margin")}:
            return self.send((ROOT/path.lstrip("/")).read_bytes(),"image/png")
        if path == "/install":
            return self.send((ROOT/"install.html").read_bytes(), "text/html; charset=utf-8")
        mobile_assets = {"/manifest.webmanifest": "application/manifest+json", "/sw.js": "application/javascript",
                         "/apple-touch-icon.png": "image/png", "/app-icon-192.png": "image/png", "/app-icon-512.png": "image/png"}
        if path in mobile_assets:
            return self.send((ROOT/path[1:]).read_bytes(), mobile_assets[path])
        if path=="/ops-logo.png": return self.send((ROOT/"ops-logo.png").read_bytes(),"image/png")
        user=access.user(self.headers)
        if path=="/access/status":
            return self.send(json.dumps(dict(setup=access.needs_owner(),owner=bool(user and user["owner"]),signed_in=bool(user))).encode(),"application/json")
        if path=="/" and not user:
            return self.send((ROOT/"login.html").read_bytes(),"text/html; charset=utf-8")
        if not user: return self.auth_error(401)
        if path in ("/users","/access/members"):
            if not user["owner"]: return self.auth_error(403)
            if path=="/users": return self.send((ROOT/"users.html").read_bytes(),"text/html; charset=utf-8")
            return self.send(json.dumps(access.members()).encode(),"application/json")
        if path=="/": return self.send((ROOT/"index.html").read_bytes(),"text/html; charset=utf-8")
        if path=="/state": return self.send(json.dumps(state()).encode(),"application/json")
        if path.startswith("/workbook/"):
            r = db.execute("SELECT content FROM uploads WHERE hash=?", (path.split("/")[-1],)).fetchone()
            if r: return self.send(r[0],"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
        if path.startswith("/image/"):
            r=db.execute("SELECT mime,bytes FROM images WHERE id=?",(path.split("/")[-1],)).fetchone()
            if r: return self.send(r[1],r[0])
        if path.startswith("/invoice/"):
            row=db.execute("SELECT id,snapshot FROM invoices WHERE id=?",(path.split("/")[-1],)).fetchone()
            if row:
                invoice = dict(json.loads(row["snapshot"]), id=row["id"])
                if invoice.get("signatureHash"):
                    saved = db.execute("SELECT image FROM invoice_signatures WHERE hash=?", (invoice["signatureHash"],)).fetchone()
                    if not saved:
                        return self.send_error(409, "Missing invoice signature")
                    image = saved[0]
                    invoice["signature"] = base64.b64encode(image).decode()
                return self.send(json.dumps(invoice).encode(),"application/json")
        if path=="/ledger.xlsx":
            params=parse_qs(urlsplit(self.path).query)
            start=params.get("from",[""])[0]
            end=params.get("to",[""])[0]
            term=params.get("q",[""])[0].lower()
            try:
                if start: date.fromisoformat(start)
                if end: date.fromisoformat(end)
                if start and end and start>end: raise ValueError()
            except ValueError:
                return self.send(b"Invalid date range","text/plain",400)
            w=Workbook()
            w.remove(w.active)
            s=state()
            def included(t):
                fields=("vehicle","supplier","buyer","site","day","receipt")
                searchable=" ".join(str(t.get(k) or "") for k in fields)
                return (not start or t["day"]>=start) and (not end or t["day"]<=end) and term in searchable.lower()
            selected=[t for t in s["trips"] if included(t)]
            for side in ("buy","sell"):
                sheet=w.create_sheet(side.upper())
                sheet.append(["Trip","Date","Vehicle","Party","Weight","Rate","Amount","Recorded payments","Balance","Review","Receipt"])
                for t in selected:
                    if t.get(side) is None: continue
                    paid=sum(p["amount"] for p in s["payments"] if p["trip"]==t["id"] and p["side"]==side)
                    unknown=t.get(side+"Unknown")
                    sheet.append([t["id"],t["day"],t["vehicle"],t.get("supplier" if side=="buy" else "buyer"),float(t["weight"]),float(t[side+"Rate"]),t[side]/100,paid/100,None if unknown else (t[side]-paid)/100,"Confirm payment" if unknown else "",t.get("receipt")])
                    for cell in sheet[sheet.max_row]:
                        if cell.data_type=="f": cell.data_type="s"
            pending=[t for t in selected if t.get("buy") is None and t.get("sell") is None]
            if pending:
                sheet=w.create_sheet("Deliveries pending rates")
                sheet.append(["Trip","Date","Receipt","Vehicle","Site","Material","Net weight (t)","Deduction (%)","Accepted weight (t)"])
                for t in pending:
                    sheet.append([t["id"],t["day"],t.get("receipt"),t["vehicle"],t.get("site"),t.get("material"),float(t["net"]),float(t["moisture"]),float(t["weight"])])
                    for cell in sheet[sheet.max_row]:
                        if cell.data_type=="f": cell.data_type="s"
            stream=io.BytesIO(); w.save(stream)
            return self.send(stream.getvalue(),"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
        self.send_error(404)

    def do_POST(self):
        if not self.local_host(): return self.auth_error(403)
        action=self.path.strip("/")
        user=access.user(self.headers)
        if action not in ("access/login","access/setup") and not user: return self.auth_error(401)
        if action in ("access/create","access/disable","configure_ai","sign-invoice") and not user["owner"]: return self.auth_error(403)
        try:
            origin=("https://" if os.getenv("LEDGER_PUBLIC_HOST") else "http://")+self.headers["Host"]
            if self.headers.get("Content-Type")!="application/json" or self.headers.get("Origin",origin)!=origin: raise ValueError("Invalid request.")
            size=int(self.headers.get("Content-Length",0))
            if size>12_000_000: raise ValueError("File too large.")
            d=json.loads(self.rfile.read(size))
            if action == "invoice" and d.get("includeSignature") and not user["owner"]:
                return self.auth_error(403)
            if action in ("access/login","access/setup"):
                token=access.login(d,setup=action=="access/setup")
                self.session_cookie=f"ops_session={token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=28800"
                result={"ok":True}
            elif action=="access/logout":
                access.logout(self.headers)
                self.session_cookie="ops_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0"
                result={"ok":True}
            elif action=="access/create":
                access.create(d)
                result=access.members()
            elif action=="access/disable":
                access.disable(d["name"])
                result=access.members()
            else:
                with db: result=apply(action,d)
            self.send(json.dumps(result).encode(),"application/json")
        except Exception as err:
            msg="This workbook has already been imported." if isinstance(err,sqlite3.IntegrityError) else str(err)
            self.send(json.dumps({"error":msg}).encode(),"application/json",400)

if __name__=="__main__":
    HTTPServer(("127.0.0.1",int(os.environ.get("PORT",8765))),Handler).serve_forever()
