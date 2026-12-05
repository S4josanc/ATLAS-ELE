#!/usr/bin/env python3
"""Regression tests for the publication gate. No network or browser required."""
import contextlib
import importlib.util
import io
import json
import pathlib
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("validate_batch", ROOT / "tools" / "validate_batch.py")
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)

BASE = ["qa-001", "Centro Español de Prueba", "academy", "Paris", "France",
        48.8566, 2.3522, "https://example.org", True,
        "10 rue Exemple, 75001 Paris", "exact", "https://example.org/about"]

def check(row, existing=None):
    out = io.StringIO()
    with contextlib.redirect_stdout(out):
        code = module.validate([row], existing or [])
    return code, json.loads(out.getvalue())

class CandidateCoordinatesTests(unittest.TestCase):
    def test_valid_coordinates_accepted(self):
        code, result = check(BASE.copy())
        self.assertEqual((code, result["accepted"]), (0, 1))

    def test_nan_rejected(self):
        row = BASE.copy()
        row[5] = float("nan")
        code, result = check(row)
        self.assertEqual(code, 1)
        self.assertIn("invalid coordinates", result["errors"][0][1])

    def test_infinity_rejected(self):
        row = BASE.copy()
        row[6] = float("inf")
        code, result = check(row)
        self.assertEqual(code, 1)
        self.assertIn("invalid coordinates", result["errors"][0][1])

    def test_boolean_coordinates_rejected(self):
        row = BASE.copy()
        row[5] = True
        code, result = check(row)
        self.assertEqual(code, 1)
        self.assertIn("invalid coordinates", result["errors"][0][1])

    def test_out_of_range_rejected(self):
        row = BASE.copy()
        row[5] = 100
        code, result = check(row)
        self.assertEqual(code, 1)
        self.assertIn("invalid coordinates", result["errors"][0][1])

    def test_duplicate_identity_rejected(self):
        code, result = check(BASE.copy(), [BASE.copy()])
        self.assertEqual(code, 1)
        self.assertIn("duplicate ID", result["errors"][0][1])

if __name__ == "__main__":
    unittest.main()
