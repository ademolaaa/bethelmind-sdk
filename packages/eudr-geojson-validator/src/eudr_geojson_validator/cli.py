import argparse, json
from pathlib import Path
from . import validate_geojson_local

def main() -> None:
    p = argparse.ArgumentParser(prog="eudr-validate", description="Local-first EUDR GeoJSON validator")
    p.add_argument("file", help="Path to GeoJSON file")
    args = p.parse_args()
    data = json.loads(Path(args.file).read_text(encoding="utf-8"))
    print(json.dumps(validate_geojson_local(data), indent=2))
