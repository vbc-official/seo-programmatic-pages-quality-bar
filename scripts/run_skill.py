#!/usr/bin/env python3
"""Python runner and input validator for seo-programmatic-pages-quality-bar."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "304",
  "slug": "seo-programmatic-pages-quality-bar",
  "title": "High-Value Programmatic SEO Pages Without Thin-Content Penalties",
  "description": "Architects scalable programmatic SEO page templates backed by unique structured datasets, proprietary calculations, and genuine user utility so every generated URL clears quality bars.",
  "category": "SEO, Content & Copywriting",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Programmatic Pattern & Keyword Formula",
      "detail": "Target pattern (for example, '[Tool A] + [Tool B] integration' or 'Salary for [Role] in [City]') and sample SERPs."
    },
    {
      "field": "Underlying Dataset",
      "detail": "Database tables, APIs, or proprietary metrics available per entity row, including completeness rates."
    },
    {
      "field": "Minimum Viable Utility",
      "detail": "What a visitor expects to accomplish on the page (compare specs, calculate cost, view local providers, copy workflow)."
    },
    {
      "field": "Technical Infrastructure",
      "detail": "CMS or framework handling dynamic routes, internal linking pagination, and sitemap generation."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Validate Demand and SERP Viability",
      "actions": [
        "Test 10 representative head, mid-tail, and long-tail combinations against live SERPs to confirm search demand and page-type fit.",
        "Estimate realistic addressable volume and exclude zero-demand permutations."
      ]
    },
    {
      "stepTitle": "Audit Dataset Uniqueness and Completeness",
      "actions": [
        "Inventory all unique data points available per page (specs, pricing, benchmarks, reviews, local stats, compatibility flags).",
        "Set a strict completeness gate (for example, minimum 5 populated data fields) below which a page is `noindex` or omitted."
      ]
    },
    {
      "stepTitle": "Design Modular Template and Dynamic Components",
      "actions": [
        "Build a page wireframe mixing structured tables/charts, conditional prose blocks, FAQs, and contextual CTAs.",
        "Ensure H1, title tag, meta description, and lead summary dynamically reflect entity-specific attributes."
      ]
    },
    {
      "stepTitle": "Engineer Scalable Internal Linking",
      "actions": [
        "Create HTML hub/category index pages (by letter, category, or region) so no programmatic page exceeds 3 clicks from root.",
        "Add 'Related Entities' modules linking each page to 4-6 semantically adjacent peers."
      ]
    },
    {
      "stepTitle": "Pilot Rollout and Indexation Gate Check",
      "actions": [
        "Launch a pilot batch of 25-50 pages first and monitor Search Console indexing rate and engagement over 4-6 weeks.",
        "Refine template depth or prune low-performing combinations before scaling to the full dataset."
      ]
    }
  ],
  "rules": [
    "Uniqueness Threshold: At least 40% of visible page value (data rows, computed outputs, or conditional insights) must be entity-specific.",
    "Indexation Gate: If `populated_attributes < min_threshold`, apply `noindex, follow` and exclude from XML sitemap.",
    "Pilot Rule: Validate <= 50 URLs in production before generating 500+ URLs."
  ],
  "pitfalls": [
    "Generating 5,000 city or industry pages where only the H1 and two nouns change.",
    "Publishing empty or near-empty pages for combinations lacking underlying data.",
    "Dumping thousands of unlinked URLs into an XML sitemap without crawlable category hubs."
  ],
  "checklist": [
    "Programmatic SEO data schema and minimum completeness threshold specification.",
    "Annotated page template wireframe with conditional copy logic and dynamic metadata formulas.",
    "Internal linking hub-and-category hierarchy plan.",
    "Pilot rollout scorecard tracking indexation ratio, impressions, and bounce/engagement metrics."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
