from collections import defaultdict
from datetime import date
from decimal import Decimal, ROUND_HALF_UP
from io import BytesIO
import json
import re

from openpyxl import load_workbook


def minor(value):
    return int((Decimal(str(value))*100).quantize(Decimal("1"), rounding=ROUND_HALF_UP))


def ingest(db, raw, name, digest, classification=None):
    book = load_workbook(BytesIO(raw), read_only=True, data_only=True)
    match = re.search(r'BUY-SELL\s+(.+?)\.xlsx$', name, re.I)
    site = re.sub(r'\s*(?:- Copy|\(\d+\))$', '', match[1], flags=re.I).strip().title() if match else ''
    prior = defaultdict(list)
    for row in db.execute("SELECT id,data FROM trips ORDER BY id"):
        t = json.loads(row["data"])
        prior[(t.get("site","").lower(),t["day"],t["vehicle"].strip().upper(),Decimal(t["weight"]))].append((row["id"],t))
    issues=[]
    used=defaultdict(int)
    found=False
    for sheet in book:
        rows=iter(sheet.values)
        first=next(rows,())
        if not first: continue
        side=str(first[0]).strip().lower()
        if side in ("buy","sell"):
            header=next(rows,())
            start=3
        elif "DATE" in first:
            if classification not in ("buy","sell"):
                raise ValueError("Choose Buy or Sell for the unlabelled sheet.")
            side=classification
            header=first
            start=2
        else: continue
        found=True
        columns={str(v).strip().upper():i for i,v in enumerate(header) if v}
        for lineno,row in enumerate(rows,start):
            def get(key):
                return row[columns[key]] if key in columns else None
            if any('TOTAL' in str(v).upper() for v in row[:2]): continue
            vehicle=get("VECHILE NO.")
            day=get("DATE")
            stamp=day.strftime("%Y-%m-%d") if isinstance(day,date) else ""
            amount=get("PAYMENT")
            ref=f"{name} · {sheet.title} {lineno}"
            account=str(get("METHOD") or "Unspecified")
            if not vehicle:
                if isinstance(amount,(float,int)) and amount:
                    db.execute("INSERT INTO payments VALUES(NULL,NULL,?,?,?,?,?)",(side,minor(amount),stamp,account,ref))
                    if not stamp: issues.append(f"{sheet.title} {lineno}: check payment date ({day or 'blank'}).")
                continue
            if not stamp or not isinstance(get("RATE"),(int,float)):
                issues.append(f"{sheet.title} {lineno}: review date or rate.")
                continue
            weight=Decimal(str(get("WEIGHT")))
            key=(site.lower(),stamp,str(vehicle).strip().upper(),weight)
            occurrence=used[(key,side)]
            used[(key,side)]+=1
            options=prior[key]
            if occurrence<len(options):
                ident,t=options[occurrence]
            else:
                t=dict(site=site,material="Red sand",day=stamp,vehicle=str(vehicle),weight=str(weight),net=str(get("NET WEIGHT") or weight),moisture=str(get("MOISTURE") or 0),buy=None,sell=None)
                ident=db.execute("INSERT INTO trips(data) VALUES('{}')").lastrowid
                options.append((ident,t))
            value=minor(get("AMOUNT") if get("AMOUNT") is not None else weight*Decimal(str(get("RATE"))))
            if t.get(side) is not None:
                if t[side]!=value or t.get(side+"Paid",0)!=(minor(amount) if isinstance(amount,(int,float)) else 0):
                    issues.append(f"{sheet.title} {lineno}: overlapping entry differs from trip #{ident}.")
            else:
                t.update({side:value, side+"Rate":str(get("RATE")),side+"Unknown":amount is None})
                if isinstance(amount,(float,int)) and amount:
                    t[side+"Paid"]=minor(amount)
                    db.execute("INSERT INTO payments VALUES(NULL,?,?,?,?,?,?)",(ident,side,minor(amount),stamp,account,ref))
            if side=="sell" and get("RECIEPT NO") and not t.get("receipt"):
                t["receipt"]=str(get("RECIEPT NO"))
            db.execute("UPDATE trips SET data=? WHERE id=?",(json.dumps(t),ident))
    book.close()
    if not found: raise ValueError("No transaction sheets recognized.")
    db.execute("INSERT INTO imports VALUES(?)",(digest,))
    db.execute("UPDATE uploads SET issue=? WHERE hash=?",(" ".join(issues),digest))
