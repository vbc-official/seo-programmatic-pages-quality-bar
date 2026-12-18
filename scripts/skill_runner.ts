import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
