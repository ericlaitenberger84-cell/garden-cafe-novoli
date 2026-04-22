"""
Garden Café — local server (static + /api/reserve)
- Serves the static site
- POST /api/reserve => saves reservation to SQLite + relays email via formsubmit.co
"""
import json
import os
import sqlite3
import urllib.request
import urllib.parse
from datetime import datetime
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from http import HTTPStatus

ROOT = os.path.dirname(os.path.abspath(__file__))
DB = os.path.join(ROOT, "reservations.db")
EMAIL = "ericlaitenberger84@gmail.com"
# Render injects PORT via env var; 8765 is the local default
PORT = int(os.environ.get("PORT", "8765"))
HOST = "0.0.0.0" if os.environ.get("PORT") else "127.0.0.1"

# --- WhatsApp (CallMeBot) ---
# Phone must be in international format WITHOUT + or 00  (e.g. 41762395707)
WHATSAPP_PHONE  = "41762395707"
# The API key is issued by CallMeBot after activation.
# Read from env var so the key is not committed. Set it with:
#   set CALLMEBOT_APIKEY=123456     (Windows CMD)
#   $env:CALLMEBOT_APIKEY='123456'  (PowerShell)
WHATSAPP_APIKEY = os.environ.get("CALLMEBOT_APIKEY", "")

def init_db():
    con = sqlite3.connect(DB)
    con.execute("""CREATE TABLE IF NOT EXISTS reservations (
        id       INTEGER PRIMARY KEY AUTOINCREMENT,
        nome     TEXT NOT NULL,
        email    TEXT,
        telefono TEXT,
        data     TEXT NOT NULL,
        ora      TEXT NOT NULL,
        persone  INTEGER,
        note     TEXT,
        created  TEXT NOT NULL
    )""")
    con.commit()
    con.close()

def save_reservation(d):
    con = sqlite3.connect(DB)
    cur = con.cursor()
    cur.execute("""INSERT INTO reservations
        (nome,email,telefono,data,ora,persone,note,created)
        VALUES (?,?,?,?,?,?,?,?)""",
        (d.get("nome",""), d.get("email",""), d.get("telefono",""),
         d.get("data",""), d.get("ora",""),
         int(d.get("persone",1) or 1),
         d.get("note",""),
         datetime.now().isoformat(timespec="seconds")))
    con.commit()
    rid = cur.lastrowid
    con.close()
    return rid

def send_email(d, rid):
    """Relay reservation to the bar owner via formsubmit.co (no signup).
    The FIRST submission to a new email triggers an activation email from formsubmit.
    After activation, every subsequent submission is forwarded to the inbox.
    """
    try:
        payload = json.dumps({
            "_subject": f"Nuova prenotazione Garden Cafe #{rid}",
            "_template": "table",
            "_captcha": "false",
            "Nome":     d.get("nome",""),
            "Data":     d.get("data",""),
            "Ora":      d.get("ora",""),
            "Persone":  d.get("persone",""),
            "Email":    d.get("email",""),
            "Telefono": d.get("telefono",""),
            "Note":     d.get("note",""),
            "ID":       str(rid),
        }).encode("utf-8")
        req = urllib.request.Request(
            f"https://formsubmit.co/ajax/{EMAIL}",
            data=payload,
            headers={
                "Content-Type": "application/json",
                "Accept": "application/json",
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
                "Referer": "https://gardencafe-novoli.it",
                "Origin": "https://gardencafe-novoli.it",
            },
            method="POST"
        )
        with urllib.request.urlopen(req, timeout=15) as r:
            body = r.read().decode("utf-8", errors="ignore")
            print(f"[email] {r.status} - {body[:250]}")
            return '"success":"true"' in body or r.status == 200
    except Exception as e:
        print(f"[email] ERROR: {e}")
        return False


def send_whatsapp(d, rid):
    """Send a WhatsApp notification via CallMeBot (free, personal use)."""
    if not WHATSAPP_APIKEY:
        print("[whatsapp] skipped - CALLMEBOT_APIKEY not set")
        return False
    text = (
        f"*Nuova prenotazione Garden Cafe* #{rid}\n"
        f"Nome: {d.get('nome','-')}\n"
        f"Data: {d.get('data','-')} ore {d.get('ora','-')}\n"
        f"Persone: {d.get('persone','-')}\n"
        f"Tel: {d.get('telefono','-')}\n"
        f"Email: {d.get('email','-')}\n"
        f"Note: {d.get('note','') or '-'}"
    )
    params = urllib.parse.urlencode({
        "phone":  WHATSAPP_PHONE,
        "text":   text,
        "apikey": WHATSAPP_APIKEY,
    })
    url = f"https://api.callmebot.com/whatsapp.php?{params}"
    try:
        with urllib.request.urlopen(url, timeout=15) as r:
            body = r.read().decode("utf-8", errors="ignore")
            ok = r.status == 200 and "Message queued" in body or "Message Sent" in body or r.status == 200
            print(f"[whatsapp] {r.status} - {body[:200]}")
            return ok
    except Exception as e:
        print(f"[whatsapp] ERROR: {e}")
        return False


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=ROOT, **k)

    def log_message(self, fmt, *args):
        print(f"[{self.address_string()}] {fmt % args}")

    def _json(self, status, obj):
        data = json.dumps(obj).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        if self.path == "/api/reserve":
            length = int(self.headers.get("Content-Length", 0))
            raw = self.rfile.read(length).decode("utf-8", errors="ignore")
            try:
                d = json.loads(raw)
            except Exception:
                return self._json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "invalid json"})

            required = ["nome", "data", "ora"]
            missing = [k for k in required if not d.get(k)]
            if missing:
                return self._json(HTTPStatus.BAD_REQUEST,
                                  {"ok": False, "error": f"missing: {', '.join(missing)}"})

            rid = save_reservation(d)
            mailed = send_email(d, rid)
            whatsapped = send_whatsapp(d, rid)
            print(f"[reserve] #{rid} nome={d.get('nome')} data={d.get('data')} ora={d.get('ora')} email={mailed} whatsapp={whatsapped}")
            return self._json(HTTPStatus.OK, {"ok": True, "id": rid, "email": mailed, "whatsapp": whatsapped})

        return self._json(HTTPStatus.NOT_FOUND, {"ok": False, "error": "not found"})


if __name__ == "__main__":
    init_db()
    print(f"Garden Cafe server running on http://localhost:{PORT}")
    print(f"DB:       {DB}")
    print(f"Email:    {EMAIL}")
    print(f"WhatsApp: +{WHATSAPP_PHONE}  (apikey {'SET' if WHATSAPP_APIKEY else 'MISSING - activate CallMeBot first'})")
    with ThreadingHTTPServer((HOST, PORT), Handler) as s:
        s.serve_forever()
