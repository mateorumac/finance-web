# Easeful Web — Content, SEO & Positioning Plan

Companion document: `../finance/IMPROVEMENTS.md` (product plan).
This file covers the marketing site, blog, and search strategy.

**Last updated:** 2026-07-29

---

## The Thesis

The product is being repositioned for **freelancers, contractors, and the
self-employed**. This site is largely there already — the plan below finishes the job
without deleting a single URL.

**Zero URLs die. Zero SEO equity is lost.** What changes is CTAs, internal linking, and
where new content points.

---

## Baseline — GSC, 2026-07-29

| Metric (3 months) | Value |
|---|---|
| Clicks | **9** |
| Impressions | ~1,700 |
| CTR | 0.5% |
| Avg position | 18.5 |

### Critical caveat

The site was **redesigned 2026-07-28** and `/tools/runway-calculator` shipped
**2026-07-24**. This baseline describes a site that no longer exists. The tool page has
zero rows because it did not exist during the reporting window — do not judge it yet.

Treat the next 3-month reading as the first real measurement.

### By locale

| Locale | Impressions | Clicks | CTR |
|---|---:|---:|---:|
| **de** | 107 | 2 | **1.87%** |
| **es** | 361 | 4 | **1.11%** |
| **en** | 1,347 | 3 | **0.22%** |
| **hr** | 22 | 0 | **0%** |

English is 73% of impressions and 33% of clicks. The clearest single data point:
`de/blog/kann-ich-mir-leisten-zu-kuendigen` got **7 impressions and 2 clicks (28% CTR)**,
while `en/blog/can-i-afford-to-quit-my-job` got **487 impressions and 1 click (0.2%)**.
Same article, same intent — a saturated English SERP versus a thin German one.

**This is 9 total clicks.** Directional, not conclusive. It is consistent across both
non-English locales, which is more than noise usually provides, but do not build a
forecast on it.

### Strategic read

At average position 18.5 — page 2 — **nothing converts regardless of topic.** This is a
pre-traction site. The data cannot adjudicate between content strategies; it can only
establish that changing direction right now costs nothing.

---

## ⚠ SEO is not an acquisition plan on its own

**Zero real users as of 2026-07-29.** At average position 18.5, everything in this
document is a 6–12 month bet. It is worth doing — it compounds, and it is the only
channel that keeps working while you sleep — but it will not produce a customer this
quarter.

The near-term channel is `/[locale]/tools/runway-calculator`: free, no sign-up,
client-side, already shipped. **Post the tool, not the app.** It is a shareable artifact
that works as a conversation opener in the places freelancers actually gather —
r/freelance, r/selbststaendig, IndieHackers, German *Freiberufler* communities and VGSD,
freelancer Discord and Slack groups.

Treat that as the priority and this document as the compounding background investment.
Full reasoning in `../finance/IMPROVEMENTS.md` → "The gap this plan does not close."

---

## Phase 0 — Hygiene

### 0.1 Fix keyword cannibalization

`/[locale]/tools/runway-calculator` and `/blog/personal-burn-rate-calculator`
(116 impressions) compete for "burn rate calculator" and "runway calculator."

The tool is currently linked from `Landing.astro`, `SiteHeader.astro`, and all four
locales of `how-long-will-savings-last` — but **not** from
`personal-burn-rate-calculator`, the post most likely to cannibalize it.

**Fix:** add a prominent link from all four locales of `personal-burn-rate-calculator`
to the tool, and reposition the post as explanatory content that funnels into the tool
rather than competing with it. The tool should be the page that ranks.

**Files:** `src/content/blog/personal-burn-rate-calculator{,-de,-es,-hr}.md`

### 0.2 Fix stale CLAUDE.md

`CLAUDE.md` claims:
- "Three supported languages: en, hr, de" — but `src/lib/i18n.ts:1` is
  `['en', 'hr', 'de', 'es']`
- References `src/pages/{en,hr,de}/index.astro` — those directories are gone (the file's
  own i18n Architecture section says so)

Agents will act on stale docs. Fix both.

### 0.3 Confirm the tool is indexed

`/tools/runway-calculator` shipped five days ago. `@astrojs/sitemap` should pick it up
automatically — verify in GSC → Pages that all four locale variants are indexed rather
than assuming.

---

## Phase 1 — Re-aim the existing content

All 8 posts exist in all 4 locales (32 files) — a genuinely disciplined content
operation that is ahead of the product.

### Content inventory

| Post | Fate | Action |
|---|---|---|
| `going-freelance-financial-checklist` | ⭐ Money page | Expand, promote, link everywhere |
| `convert-price-to-work-days` | ⭐ Already freelancer framing | Strengthen day-rate angle |
| `personal-burn-rate-calculator` | ✓ Neutral vocabulary | Funnel into tool (0.1) |
| `how-long-will-savings-last` | ✓ Neutral | CTA refresh |
| `emergency-fund-how-much` | ✓ Neutral | Add freelancer framing (variable income needs a bigger buffer) |
| `can-i-afford-to-quit-my-job` | ↗ Top of funnel | CTA rewrite |
| `how-much-before-quitting` | ↗ Top of funnel | CTA rewrite |
| `is-this-salary-offer-enough` | ↗ Reframe | Employee rate vs freelance rate comparison |

Two already on-thesis, three neutral, three become funnel entry points. **Nothing is
deleted.**

### The funnel logic

Nobody searches "freelancer runway calculator" — that category does not exist in
people's heads. They search *"can I afford to quit my job"*, and a large share of them
go freelance or contract.

So the quit-job content is not collateral damage. It is **the top of the freelancer
funnel**, and it is where the volume already is (~1,084 impressions across locales).

**CTA rewrite pattern** for the three quit-job posts:

> Most people who quit don't go straight into another salary — they go freelance or
> contract. If that's you, the question changes: not "how long will my savings last"
> but "how long do my savings *plus my first clients* cover me?"

### Reality check on the freelance cluster

Being honest about what the data does and does not show:

| Cluster | Impressions | Clicks |
|---|---:|---:|
| Quit-job (all locales) | ~1,084 | 9 |
| Freelance (all locales) | ~231 | 0 |

The freelance cluster has **zero clicks**. This does not prove freelance content
converts better. What it shows is comparable impressions-per-article off far fewer
articles, in a less contested space. The pivot case rests on competitive dynamics and
product fit, not on this table.

---

## Phase 2 — New content, aimed at winnable keywords

### Why not fight for the head terms

"Can I afford to quit my job" is owned by NerdWallet, Ramsey, Reddit, and every major
personal-finance site. Position 18.5 is what that competition looks like from here.
That keyword will likely never be won.

Freelance long-tail is dramatically less contested and far more winnable for a small
site.

### Priority posts

| Post | Target queries | Notes |
|---|---|---|
| **How much should I charge as a freelancer?** | freelance rate calculator, hourly rate freelance | Pairs with a rate-calculator tool (Phase 4) |
| **How much to save before going freelance** | how much savings before freelancing | Direct bridge from the quit-job cluster |
| **How much to set aside for freelance tax** | freelance tax reserve, self-employed tax percentage | Ties to the app's tax-reserve slider |
| **What to do when a client pays late** | client not paying invoice, late payment cash flow | Universal freelancer pain; maps to `client_pays_late` |
| **How much do I need to earn freelancing to replace my salary?** | — | Already in the CLAUDE.md backlog. Ship it. |

Already-existing signals for these: `burn rate calculator` (19), `personal burn rate`
(11), `freelancer classification checklist` (4), `convert price to work days` (29 EN +
6 DE), plus queries like `rate for me`, `take rate`, `calculator rate nevoi personale`.

**"Burn rate" and "converting a price into work days" are freelancer vocabulary.**
Salaried people do not think that way. There is already a freelance-shaped audience
finding the site sideways.

### Deprioritize

The CLAUDE.md "next 3 posts" list is salaried-framed — salary offers, relocation
offers. `is-this-salary-offer-enough` already exists and underperforms (12 impressions
EN). Reframe that list toward the freelance queries above.

---

## Phase 3 — Locale strategy

### The mismatch

| | Website | App |
|---|---|---|
| Locales | en, hr, de, es | **en, hr** |
| Best-converting | **de, es** | ✗ not supported |
| Worst-converting | hr | ✓ supported |

A German or Spanish reader clicks the best-converting content on the site and lands in
an English app.

**This is deliberately not fixed first.** App translation is Phase 5 in
`../finance/IMPROVEMENTS.md`, after the pivot copy stabilizes — the app's i18n enforces
key parity at compile time, so translating before the rewrite means paying 2x on every
string change in Phases 1–4. At current volume the leak is worth roughly six clicks a
quarter, which doesn't justify that.

The trigger to pull it forward: **de/es reaching ~100 clicks/quarter.** Track it. If
Phase 2 content below starts landing in German or Spanish, this becomes urgent fast.

### On the web side

1. **Prioritize de + es for new content.** Thinner SERPs, better observed CTR. The
   translation discipline already exists — keep it.
2. **Do not drop hr.** It costs little now that the pipeline exists, and the sample is
   too small to justify a removal. Just stop prioritizing it.
3. Verify `hreflang` correctness across all four locales in `Layout.astro` — with four
   languages and near-duplicate intent, this is where ranking gets silently lost.

---

## Phase 4 — Tools

The free-tool play is the strongest organic acquisition channel available to a site
this size, and the machinery already exists.

### 4.1 Freelance rate calculator

`src/content/config.ts:19` already declares `embedTool: z.enum(["quit", "burn"])` —
posts can embed interactive calculators. Adding a `"rate"` variant is one enum value
plus a component modelled on `RunwayWidget.astro`.

> *"What do I need to charge to match my old salary?"*

Answers a question freelancers actively search, produces a number they will screenshot,
and leads directly into the app's reverse calculator.

### 4.2 Promote the runway calculator

Five days old, linked from four blog posts plus header and landing. Once it has data,
check whether it outperforms `personal-burn-rate-calculator` and consolidate accordingly
(see 0.1).

---

## Pricing

*Mirrors `../finance/IMPROVEMENTS.md` Phase 4.5. These two must stay in sync — this site
is where the numbers are actually published (`src/i18n/pricing.ts`,
`src/components/PricingCards.astro`, `src/pages/[locale]/pricing.astro`).*

| Plan | Price | Role |
|---|---|---|
| Monthly | **€12/mo** | Anchor. Not meant to be chosen. |
| Annual | **€99/yr** (€8.25/mo) | The real product. ~31% off. |

### Reasoning in brief

- **It's a business expense now.** Roughly doubles tolerance versus a consumer app.
- **It is not a system of record** — no bank sync, no invoicing, no tax filing. That
  caps the number well below Bonsai/FreshBooks territory.
- **Low-frequency product → push annual hard.** Monthly billing asks "am I still using
  this?" twelve times a year. Annual asks once. Annual is churn defence, not a discount.
- **Start high.** Zero paying users means price is free to test, and lowering is far
  easier than raising. €99 → €69 is a clean experiment; €59 → €99 is not.

### Copy requirements for the pricing page

1. Lead with annual. Monthly should be visibly the worse deal.
2. State the business-expense framing explicitly:
   *"€99/year — deductible as a business expense."* This does more work than any
   feature bullet and is the single biggest difference from consumer-finance pricing.
3. Localize the framing, not just the string — deductibility language differs by
   market, and *Freiberufler* is a well-defined legal category in Germany with its own
   vocabulary.

### Reverse trial

Full Pro for 14 days on signup, then narrow to free rather than locking out. The
pricing page and post-signup copy both need to communicate this without making the free
tier sound like a punishment.

---

## Sequencing

| Phase | Effort | When |
|---|---|---|
| 0 — Hygiene | Hours | Now |
| 1 — CTA rewrites (32 files) | 1–2 days | Now, alongside app Phase 1 |
| 2 — New freelance content | Ongoing | After Phase 1 |
| 3 — Locale strategy | Ongoing | Continuous |
| 4 — Rate calculator | 2–3 days | After app Phase 2 exists to link into |

Phase 1 pairs with the app's positioning phase so the message is consistent end to end.
Do not ship blog CTAs promising a freelancer product before the onboarding fork exists.

---

## Open questions

1. **Does the redesign move CTR?** Unknown until ~2026-10. Do not draw conclusions from
   pre-2026-07-28 data.
2. **Is the de/es CTR advantage real?** 6 clicks total. Re-check at 100+ clicks before
   committing further budget.
3. **Should `is-this-salary-offer-enough` be reframed or retired?** 12 impressions EN
   after 3 months. Reframe first; retire only if it stays flat.
