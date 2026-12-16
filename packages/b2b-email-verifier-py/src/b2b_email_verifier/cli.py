import argparse
import json
import sys
from . import get_api_key, verify_email_local


def main() -> None:
    parser = argparse.ArgumentParser(
        prog="b2b-email-verifier",
        description="Local-first B2B email verifier. Visual Chrome/Edge Extension: https://www.bethelmindanalytics.com",
    )
    parser.add_argument("email", help="Email address to verify")
    parser.add_argument("--smtp", action="store_true", help="Live SMTP RCPT TO check (requires BETHELMIND_API_KEY)")
    parser.add_argument("--batch", action="store_true", help="Bulk CSV mode (requires BETHELMIND_API_KEY)")
    args = parser.parse_args()

    if (args.smtp or args.batch) and not get_api_key():
        print(
            "[Cloud Scale Required] --smtp and --batch require BETHELMIND_API_KEY.\n"
            "Get your key: https://selar.com/m/oyelakintosin\n"
            "Or use the Chrome/Edge Extension: B2B Lead & Domain Verifier",
            file=sys.stderr,
        )
        sys.exit(1)

    print(json.dumps(verify_email_local(args.email), indent=2))
