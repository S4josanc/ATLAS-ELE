#!/usr/bin/env python3
"""Offline regression tests for official French Spanish-section discovery."""
import importlib.util
import pathlib
import unittest
from unittest.mock import patch

ROOT = pathlib.Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("france_spanish_crossmatch", ROOT / "tools" / "france_spanish_crossmatch.py")
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)

def section(uai, year=2026):
    return {"uai": uai, "annee": year, "section": "ESPAGNOLE"}

def directory():
    return {"results": [{
        "identifiant_de_l_etablissement": "0011111A",
        "nom_etablissement": "Collège Exemple", "nom_commune": "Paris",
        "adresse_1": "10 rue Exemple", "code_postal": "75001",
        "latitude": 48.8566, "longitude": 2.3522,
        "web": "https://example.fr", "precision_localisation": "address"
    }]}

class CrossmatchTests(unittest.TestCase):
    def test_paginates_until_total(self):
        pages = [
            {"results": [{"uai": "0011111A"}], "total_count": 2},
            {"results": [{"uai": "0011112B"}], "total_count": 2},
        ]
        with patch.object(module, "PAGE_SIZE", 1), patch.object(module, "query", side_effect=pages) as mock:
            self.assertEqual(len(module.fetch_all(module.SECTIONS, "section = 'ESPAGNOLE'")), 2)
            self.assertEqual(mock.call_count, 2)

    def test_only_latest_year_and_unique_uai(self):
        rows = [section("0011111A", 2025), section("0011111A", 2026),
                section("0011111A", 2026), section("0011112B", 2026)]
        report = module.crossmatch(rows, lambda uai: {**directory(), "results": [{**directory()["results"][0], "identifiant_de_l_etablissement": uai}]})
        self.assertEqual(report["school_year"], 2026)
        self.assertEqual(report["unique_current_uai"], 2)
        self.assertEqual(report["matched_with_basic_fields"], 2)
        self.assertFalse(report["publication_performed"])

    def test_incomplete_is_never_candidate(self):
        incomplete = directory()
        incomplete["results"][0]["web"] = None
        report = module.crossmatch([section("0011111A")], lambda uai: incomplete)
        self.assertEqual(report["matched_with_basic_fields"], 0)
        self.assertEqual(report["requires_review"], 1)

    def test_invalid_coordinates_go_to_review(self):
        data = directory()
        data["results"][0]["latitude"] = float("nan")
        report = module.crossmatch([section("0011111A")], lambda uai: data)
        self.assertEqual(report["matched_with_basic_fields"], 0)
        self.assertEqual(report["requires_review"], 1)

    def test_wrong_directory_uai_goes_to_review(self):
        data = directory()
        data["results"][0]["identifiant_de_l_etablissement"] = "0099999Z"
        report = module.crossmatch([section("0011111A")], lambda uai: data)
        self.assertEqual(report["matched_with_basic_fields"], 0)
        self.assertEqual(report["requires_review"], 1)

    def test_missing_directory_match_goes_to_review(self):
        report = module.crossmatch([section("0011111A")], lambda uai: {"results": []})
        self.assertEqual(report["requires_review"], 1)
        self.assertEqual(report["matched_with_basic_fields"], 0)

if __name__ == "__main__":
    unittest.main()
