#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
