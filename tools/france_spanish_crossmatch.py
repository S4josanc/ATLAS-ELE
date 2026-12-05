#!/usr/bin/env python3
"""Crossmatch officially listed Spanish international sections against French school directory.

Discovery only: output is an audit artefact, NEVER a public map import.
Data: data.education.gouv.fr, Opendatasoft Explore API v2.1.
"""
import gzip
import json
import math
import pathlib
import re
import urllib.parse
import urllib.request

BASE = "https://data.education.gouv.fr/api/explore/v2.1/catalog/datasets/"
SECTIONS = "fr-en-sections-internationales"
DIRECTORY = "fr-en-annuaire-education"
PAGE_SIZE = 100


def query(dataset, params):
    url = BASE + dataset + "/records?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": "AtlasELE-research/1.0"})
    with urllib.request.urlopen(req, timeout=45) as response:
        raw = response.read()
    if raw[:2] == bytes((31, 139)):
        raw = gzip.decompress(raw)
    return json.loads(raw.decode("utf-8"))


def fetch_all(dataset, where):
    """Page until the source total is reached (not an arbitrary first-100 cap)."""
    records = []
    offset = 0
    while True:
        page = query(dataset, {"where": where, "limit": PAGE_SIZE, "offset": offset})
        batch = page.get("results", [])
        records.extend(batch)
        offset += len(batch)
        if not batch or offset >= page.get("total_count", offset):
            return records


def choose_current_sections(rows):
    """Use latest reported rentrée per UAI; never count repeated UAI as multiple sites."""
    by_uai = {}
    pending = []
    latest = max((int(row.get("annee") or 0) for row in rows), default=0)
    for row in rows:
        uai = str(row.get("uai") or "").strip().upper()
        if not re.fullmatch(r"[0-9]{7}[A-Z]", uai):
            pending.append({"reason": "missing or invalid UAI", "section": row})
            continue
        year = int(row.get("annee") or 0)
        if year != latest:
            continue
        by_uai.setdefault(uai, []).append(row)
    return latest, by_uai, pending


def coordinates_ok(lat, lon):
    return (type(lat) in (float, int) and type(lon) in (float, int)
            and math.isfinite(lat) and math.isfinite(lon)
            and -90 <= lat <= 90 and -180 <= lon <= 180)


def crossmatch(section_rows, get_directory):
    latest, groups, pending = choose_current_sections(section_rows)
    matches = []
    for uai, sections in sorted(groups.items()):
        try:
            result = get_directory(uai)
        except Exception as exc:
            pending.append({"uai": uai, "reason": "directory lookup failed", "detail": str(exc)})
            continue
        rows = result.get("results", [])
        if len(rows) != 1:
            pending.append({"uai": uai, "reason": "directory match missing or ambiguous", "matches": len(rows)})
            continue
        r = rows[0]
        actual_uai = str(r.get("identifiant_de_l_etablissement") or "").strip().upper()
        if actual_uai != uai:
            pending.append({"uai": uai, "reason": "directory UAI differs from requested UAI", "returned_uai": actual_uai})
            continue
        record = {
            "uai": uai, "name": r.get("nom_etablissement"),
            "city": r.get("nom_commune"), "address": r.get("adresse_1"),
            "postal_code": r.get("code_postal"), "latitude": r.get("latitude"),
            "longitude": r.get("longitude"), "website": r.get("web"),
            "location_precision": r.get("precision_localisation"),
            "section": "ESPAGNOLE", "school_year": latest,
            "source": "https://data.education.gouv.fr/explore/dataset/fr-en-sections-internationales/",
            "directory_source": "https://data.education.gouv.fr/explore/dataset/fr-en-annuaire-education/",
            "review_status": "candidate_not_published"
        }
        missing = [k for k in ("name", "city", "address", "postal_code", "website") if not record[k]]
        if not coordinates_ok(record["latitude"], record["longitude"]):
            missing.append("valid coordinates")
        if not str(record["website"] or "").startswith(("http://", "https://")):
            missing.append("official website URL")
        if missing:
            pending.append({"uai": uai, "reason": "missing or invalid directory fields",
                            "fields": sorted(set(missing)), "record": record})
        else:
            matches.append(record)
    return {
        "school_year": latest,
        "official_spanish_rows": len(section_rows),
        "unique_current_uai": len(groups),
        "matched_with_basic_fields": len(matches),
        "requires_review": len(pending),
        "candidates": matches,
        "review": pending,
        "publication_performed": False,
        "note": "Crossmatch is evidence of Spanish international section; website, location and pre-existing ATLAS identities still require checks."
    }


def main():
    rows = fetch_all(SECTIONS, "section = 'ESPAGNOLE'")
    if not rows:
        raise RuntimeError("The French source returned zero Spanish-section rows; refusing an empty audit")
    def lookup(uai):
        safe = uai.replace("'", "''")
        return query(DIRECTORY, {"where": "identifiant_de_l_etablissement = '" + safe + "'", "limit": 2})
    report = crossmatch(rows, lookup)
    out = pathlib.Path("audits/france-spanish-uai-crossmatch.json")
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    print("Year:", report["school_year"], "Source rows:", report["official_spanish_rows"])
    print("Unique UAI:", report["unique_current_uai"], "Candidates:", report["matched_with_basic_fields"])
    print("Pending:", report["requires_review"], "Published: 0")


if __name__ == "__main__":
    main()
