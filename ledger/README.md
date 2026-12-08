# OPS Constructions ledger

Run the Python server on the computer where the ledger should be stored. Use Python 3 with SQLite and scrypt support.

    cd ledger
    python3 -m venv .venv
    .venv/bin/python -m pip install -r requirements.txt
    .venv/bin/python server.py

Open http://127.0.0.1:8765 and use the one-time code from ~/.ops-constructions/ledger.sqlite.access/owner-setup.txt to create the owner account. Use Users to add staff accounts. A new installation starts with an empty ledger.

Ledger entries and uploaded documents live in ~/.ops-constructions/ledger.sqlite. Accounts and sessions live in the adjacent ledger.sqlite.access directory. The optional assistant uses GROQ_API_KEY or the configured macOS Keychain item.

The server binds to loopback. The existing website and this local ledger have separate entry points.
