"""Translate user requests into a small set of local ledger operations."""
import json
import os
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError

import subprocess
import sys

session_key = None
if sys.platform == "darwin":
    saved = subprocess.run(["/usr/bin/security","find-generic-password","-a","ops-ledger","-s","ops-ledger-groq","-w"],capture_output=True,text=True)
    if saved.returncode == 0:
        session_key = saved.stdout.strip()

def configure(key):
    global session_key
    if not isinstance(key,str) or not key.strip(): raise ValueError("Enter a Groq API key.")
    session_key = key.strip()
    return {"configured":True}

def configured():
    return bool(session_key or os.environ.get("GROQ_API_KEY"))

def plan(question):
    if not configured(): raise ValueError("Connect Groq to use the assistant.")
    if not isinstance(question,str) or not 0 < len(question.strip()) <= 2000:
        raise ValueError("Enter a request of up to 2,000 characters.")
    instruction = """Translate the user's ledger request to one JSON object. Allowed action values: summary (financial overview), search (search trips for a vehicle, site, party or ISO date using query), alerts, balances, cash, workbook, new_trip, payment (open payment form, optionally prefill trip ID as trip, rupees as amount, side buy for paying or sell for collecting), help. Return only action, query, trip, amount, side where relevant. Never invent field values. Unsupported requests use help."""
    body={"model":os.getenv("GROQ_MODEL","openai/gpt-oss-20b"),"messages":[{"role":"system","content":instruction},{"role":"user","content":question}],"response_format":{"type":"json_object"},"max_completion_tokens":1500}
    req=Request("https://api.groq.com/openai/v1/chat/completions",data=json.dumps(body).encode(),headers={"Authorization":"Bearer "+(session_key or os.environ["GROQ_API_KEY"]),"Content-Type":"application/json","User-Agent":"OPS-Ledger/1"})
    try:
        with urlopen(req,timeout=25) as response:
            answer=json.loads(json.load(response)["choices"][0]["message"]["content"])
    except HTTPError as err: raise ValueError(f"Groq returned HTTP {err.code}. Check your API key, model access or quota.") from None
    except (TimeoutError,URLError): raise ValueError("Could not reach Groq. Try again.") from None
    if not isinstance(answer,dict) or answer.get("action") not in {"summary","search","alerts","balances","cash","workbook","new_trip","payment","help"}:
        raise ValueError("The request was unclear. Try a vehicle search or a payment request.")
    return {k:v for k,v in answer.items() if k in ("action","trip","amount","side","query") and isinstance(v,(str,int,float))}
