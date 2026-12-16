import json
import os
import re
from pathlib import Path

DISPOSABLE_DOMAINS = {
    "mailinator.com", "guerrillamail.com", "10minutemail.com", "temp-mail.org",
    "yopmail.com", "throwawaymail.com", "getnada.com", "trashmail.com",
}
EMAIL_RE = re.compile(r"^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$")


def get_api_key(explicit_key: str | None = None) -> str | None:
    if explicit_key:
        return explicit_key
    if env_key := (os.getenv("BETHELMIND_API_KEY") or os.getenv("AEROPILOT_API_KEY")):
        return env_key
    cfg = Path.home() / ".bethelmind" / "config.json"
    if cfg.exists():
        try:
            return json.loads(cfg.read_text(encoding="utf-8")).get("apiKey")
        except Exception:
            return None
    return None


def verify_email_local(email: str) -> dict:
    clean = email.strip().lower()
    valid_syntax = bool(EMAIL_RE.match(clean))
    domain = clean.split("@")[1] if valid_syntax else ""
    return {
        "email": clean,
        "valid_syntax": valid_syntax,
        "is_disposable": domain in DISPOSABLE_DOMAINS,
        "domain": domain,
        "mode": "local",
    }
