#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="304"
SKILL_SLUG="seo-programmatic-pages-quality-bar"
REPO_URL="https://github.com/vbc-official/seo-programmatic-pages-quality-bar.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Programmatic Pattern & Keyword Formula" "Target pattern (for example, '[Tool A] + [Tool B] integration' or 'Salary for [Role] in [City]') and sample SERPs."
  printf '  - %s: %s\n' "Underlying Dataset" "Database tables, APIs, or proprietary metrics available per entity row, including completeness rates."
  printf '  - %s: %s\n' "Minimum Viable Utility" "What a visitor expects to accomplish on the page (compare specs, calculate cost, view local providers, copy workflow)."
  printf '  - %s: %s\n' "Technical Infrastructure" "CMS or framework handling dynamic routes, internal linking pagination, and sitemap generation."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Programmatic SEO data schema and minimum completeness threshold specification."
  printf '%s\n' "2. [ ] Annotated page template wireframe with conditional copy logic and dynamic metadata formulas."
  printf '%s\n' "3. [ ] Internal linking hub-and-category hierarchy plan."
  printf '%s\n' "4. [ ] Pilot rollout scorecard tracking indexation ratio, impressions, and bounce/engagement metrics."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --playbook)
    printf 'Workflow Playbook for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Validate Demand and SERP Viability"
  printf '   - %s\n' "Test 10 representative head, mid-tail, and long-tail combinations against live SERPs to confirm search demand and page-type fit."
  printf '   - %s\n' "Estimate realistic addressable volume and exclude zero-demand permutations."
  printf '%s\n' "2. Audit Dataset Uniqueness and Completeness"
  printf '   - %s\n' "Inventory all unique data points available per page (specs, pricing, benchmarks, reviews, local stats, compatibility flags)."
  printf '   - %s\n' "Set a strict completeness gate (for example, minimum 5 populated data fields) below which a page is `noindex` or omitted."
  printf '%s\n' "3. Design Modular Template and Dynamic Components"
  printf '   - %s\n' "Build a page wireframe mixing structured tables/charts, conditional prose blocks, FAQs, and contextual CTAs."
  printf '   - %s\n' "Ensure H1, title tag, meta description, and lead summary dynamically reflect entity-specific attributes."
  printf '%s\n' "4. Engineer Scalable Internal Linking"
  printf '   - %s\n' "Create HTML hub/category index pages (by letter, category, or region) so no programmatic page exceeds 3 clicks from root."
  printf '   - %s\n' "Add 'Related Entities' modules linking each page to 4-6 semantically adjacent peers."
  printf '%s\n' "5. Pilot Rollout and Indexation Gate Check"
  printf '   - %s\n' "Launch a pilot batch of 25-50 pages first and monitor Search Console indexing rate and engagement over 4-6 weeks."
  printf '   - %s\n' "Refine template depth or prune low-performing combinations before scaling to the full dataset."
    printf '\nRules & Guardrails:\n'
  printf '  * %s\n' "Uniqueness Threshold: At least 40% of visible page value (data rows, computed outputs, or conditional insights) must be entity-specific."
  printf '  * %s\n' "Indexation Gate: If `populated_attributes < min_threshold`, apply `noindex, follow` and exclude from XML sitemap."
  printf '  * %s\n' "Pilot Rule: Validate <= 50 URLs in production before generating 500+ URLs."
    ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
