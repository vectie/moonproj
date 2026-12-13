"""Regressions for the reference join, independent sampling, and prose extraction."""

from collections import defaultdict
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from zipfile import ZipFile

from benchmark import aggregate, compare_references, reference_values, wrong_role_checks
from corpus import docx_sections, identify_role, prose_windows, split_sentences
from style_profile import english_profile, structural_profile
from revision_study import normalize_gap, repeated_block, rho


class SectionTests(unittest.TestCase):
    def test_mixed_sections_have_no_single_role(self):
        self.assertEqual(identify_role("Chapter 2 Literature Review"), "literature_review")
        self.assertEqual(identify_role("第4章 研究方法"), "methods")
        self.assertEqual(identify_role("Literature review and hypotheses development"), "mixed")
        self.assertEqual(identify_role("Results and discussion"), "mixed")

    def test_word_headings_skip_toc_tables_references_and_keep_subsections(self):
        ns = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"

        def paragraph(text, style=""):
            return f'<w:p><w:pPr><w:pStyle w:val="{style}"/></w:pPr><w:r><w:t>{text}</w:t></w:r></w:p>'

        body = [
            paragraph("Contents", "Heading1"), paragraph("Chapter 1 Introduction"),
            paragraph("Chapter 1 Introduction", "Heading1"), paragraph("Chapter prose."),
            paragraph("1.1 Motivation", "Heading2"), paragraph("Subsection prose."),
            "<w:tbl/>", paragraph("Figure 1 Caption"), paragraph("References", "Heading1"),
            paragraph("A reference."),
        ]
        xml = f'<w:document xmlns:w="{ns}"><w:body>{"".join(body)}</w:body></w:document>'
        with TemporaryDirectory() as path:
            docx = Path(path) / "proposal.docx"
            with ZipFile(docx, "w") as archive:
                archive.writestr("word/document.xml", xml)
            parent, child = docx_sections(docx, "en")
        self.assertEqual(parent.paragraphs, ["Chapter prose.", "Subsection prose."])
        self.assertEqual(child.paragraphs, ["Subsection prose."])
        self.assertEqual(child.role, "introduction")

    def test_sentence_boundaries_and_sampling(self):
        self.assertEqual(split_sentences("Dr. Wang checked Eq. 1.5. The test worked.", "en"),
                         ["Dr. Wang checked Eq. 1.5.", "The test worked."])
        self.assertEqual(split_sentences("研究设计有三步。先收集数据！再分析。", "zh"),
                         ["研究设计有三步。", "先收集数据！", "再分析。"])
        words = "One sample was written and checked today."
        windows = prose_windows([" ".join([words] * 20)], "en", 21, limit=3)
        self.assertEqual([size for size, _ in windows], [21, 21, 21])
        self.assertEqual(len(prose_windows([words], "en", 96)), 0)

    def test_short_samples_and_units(self):
        paragraphs = ["We reviewed the cases and selected a sample.",
                      "The sample was screened for relevance before coding."]
        en = english_profile(paragraphs)
        self.assertIsNone(en["MATTR100"])
        self.assertEqual(en["passive/100"], 50)
        self.assertAlmostEqual(structural_profile(paragraphs, "en")["passive_markers_per_100_units"], 100 / 16)
        repeated = " ".join(["data"] * 50) + "."
        at_boundary = english_profile([repeated, repeated])
        self.assertEqual(at_boundary["MATTR50"], .02)
        self.assertEqual(at_boundary["MATTR100"], .01)


class BenchmarkTests(unittest.TestCase):
    def test_revision_ranking_uses_direction_and_ignores_flat_ranges(self):
        self.assertEqual(normalize_gap({"p10": 3, "p90": 7, "target": 9}), .5)
        self.assertEqual(normalize_gap({"p10": 3, "p90": 7, "target": 5}), 0)
        self.assertIsNone(normalize_gap({"p10": 3, "p90": 3, "target": 9}))
        self.assertTrue(repeated_block({"paragraphs": ["Long repeated content " * 31] * 3}))
        self.assertAlmostEqual(rho([1, 2, 2, 3], [4, 1, 1, 0]), -1)
        self.assertIsNone(rho([1, 1, 1], [1, 2, 3]))

    def test_one_vote_per_document_and_strict_matching(self):
        rows = []
        for i in range(6):
            for value in ([0, 1, 99, 100] if i == 0 else [i]):
                rows.append({"group": "full", "language": "en", "role": "literature_review",
                             "band": 96, "document": str(i), "style": {"rhythm": value},
                             "english": {}, "neural": {}, "moonproj": {"review": {"dimensions": {}}}})
        strata = aggregate(rows)
        values = reference_values(strata, "full", "en", "literature_review", 96, "style.rhythm", "0")
        self.assertEqual(sorted(values), [1, 2, 3, 4, 5])
        self.assertEqual(reference_values(strata, "full", "en", "introduction", 96, "style.rhythm", "0"), [])
        self.assertEqual(reference_values(strata, "full", "zh", "literature_review", 96, "style.rhythm", "0"), [])
        self.assertEqual(reference_values(strata, "full", "en", "literature_review", 192, "style.rhythm", "0"), [])
        targets = defaultdict(dict, {
            ("proposal", "en", "literature_review", 96, "0", "p1"): {"style.rhythm": [3]},
            ("proposal", "en", "introduction", 96, "0", "p2"): {"style.rhythm": [3]},
        })
        matched, unmatched = compare_references(targets, strata)
        self.assertEqual((matched["reference_documents"], matched["median"], matched["status"]), (5, 3, "within"))
        self.assertEqual(unmatched["status"], "insufficient_references")
        self.assertNotIn("median", unmatched)

    def test_wrong_role_control_never_reuses_the_held_out_document(self):
        metric = "style.sentence_median_units"
        correct = {str(i): {metric: 15} for i in range(7)}
        wrong = {str(i): {metric: 30} for i in range(7)}
        strata = {
            ("full", "en", "introduction", 96): correct,
            ("full", "en", "literature_review", 96): wrong,
        }
        result = next(r for r in wrong_role_checks(strata) if r["role"] == "introduction")
        self.assertEqual((result["documents"], result["matched_inside"], result["wrong_inside"]), (7, 7, 0))


if __name__ == "__main__":
    unittest.main()
