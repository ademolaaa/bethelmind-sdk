def validate_geojson_local(data: dict) -> dict:
    return {"valid": data.get("type") in ("Polygon", "MultiPolygon", "Feature", "FeatureCollection"), "mode": "local"}
