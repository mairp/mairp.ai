# Decisions

Every choice made while building this site, and why. The build brief lived in
`/root/mairp-transform/PROMPT.md`; the content blueprint is the research-synthesized
`GAMECHANGER-PROFILE.md` (six glm-5.3-flash research agents: positioning, services,
competition, messaging, naming, experience). Newest sections at the bottom.

## Positioning

**The one-line promise**

> Networks that verify themselves. AI you can run on your own GPUs.

The practice is sold the way the reference system works: *nothing is reported done
until the device proves it.* The moat is not "AI" — every boutique says AI — it is
**verifiable sobriety**: dated numbers, public repos, filmed demos, one click away.

**Rejected alternatives**

| Alternative | Why not |
|---|---|
| "AI-native network transformation consulting" | Buzzword soup; indistinguishable from every AI agency; collapses the honesty moat. |
| "Sovereign AI consultancy" (as the lead) | Overclaims: sovereign competence is demonstrated with public artifacts (club-3090, agentic-ops-bench, agent-observability-stack) and one anonymized category; leading with it would be seller-speak. |
| A coined firm name (e.g. "Paz Fabric Works") | Inserts a fiction between personally-authored evidence and the person; implies a staffed firm; must be unwound if employment terms tighten. "The Verified Fabric" survives as the **methodology name**, not the firm name. |

**Brand:** "Marlon Paz — Network & AI Systems Consulting", personally branded, mairp.ai
as the hub. Owner sign-off 2026-10-07 (naming, tagline variant "on your own GPUs",
accent, curated+grouped grid, Core42 as credential line only).

**Broadened 2026-11-18 (owner).** The statement under the name read "I build networks
that prove their own changes, and AI that runs on your own GPUs.", which framed the work as
networks only. It now reads "I build network, cloud and AI infrastructure that proves its own
changes.", and the role line is "network, cloud and AI infrastructure architect" (title, meta
description, footer, social card). Sovereign inference on your own GPUs stays in the meta
description and the services. The jobTitle in the JSON-LD and the practice name are unchanged.

## Claim → evidence map (the honesty rule)

| Claim on the site | Evidence |
|---|---|
| 4/4 constructs converge · 0 unverified success reports · 2·2·4 fabric | `agentic-netops` README + demo video (repo, dated 2026-10); the numbers describe the public reference build only |
| Every LLM call traced; cost per agent/model/task | `agent-observability-stack` (repo + public video walkthrough) |
| 30B-class on 1× RTX 3090 vs hosted frontier | `agentic-ops-bench` (repo, dated runs) |
| ~19× query speedup (Intel Arc iGPU, Vulkan) | `qmd-memory-stack` README |
| Quantum-safe ANYsec/MACsec labs | `sros-anysec-lab`, `sros-anysec-macsec-lab` (containerlab + SROS FP5 vSIMs) |
| IEEE / Springer publications | Linked papers (ieeexplore.ieee.org/document/11080420, link.springer.com/article/10.1186/s13677-025-00814-0) |
| Spec-driven delivery method | `specstride` + specstride.ai (live), `mixture-of-loops` |
| "Sovereign inference routing and policy for a Gulf AI holding" | **Anonymized capability category only** — from private-repo evidence; no repo name, client, topology, or detail is ever shown. Same rule for: industrial agentic AI (oil & gas), ISP subscriber assurance on carrier router OS, guarded agent-operated control planes with GitOps DR, multi-agent fleet orchestration at scale, AI enablement/course-material authoring. |
| CCIE · CKA · CCNP Automation · CCNP DC · NVIDIA Agentic AI Professional · NVIDIA AI Infra & Ops · Nokia DCFP · Isovalent Lab Champion | Verified on Credly / NVIDIA; since 2026-10-27 shown as a curated 12-badge wall (self-hosted images, each linking to its verify page) in Background and About, never the lead story. Isovalent limited to the 10/20-lab badges; Cisco to the most marketable |
| Vendor fluency incl. Juniper, Red Hat | CV-backed career claim (Tigo/Citi estates, Ansible/RHEL ecosystem); vendors shown as a band, not logos |

No testimonials, no "trusted by" logos, no invented case-study metrics — anywhere.

## Design

Redesigned 2026-11-10 (owner decisions the same day): the 3D experience is dropped, the
site has one signature look with no light/dark toggle, and the page leads with Marlon,
not with the practice. Restyled 2026-12-01 as **"drafting paper"** (owner: "more post
vintage", pointing at the explainer film in Anthropic's *Previewing the Model Hardware
Standard*). The film was studied frame by frame for its grammar, not copied: no brand,
type family, artwork or layout of it is reused. Like the earlier brief, it is kept
outside the repository.

- **Why this grammar fits.** The film shows one orchestrator driving many devices, with
  each device turning green once it has done its job. That is Marlon's own subject:
  intent in, agents and controllers, and nothing counts until the device confirms it.
- **The sheet.** Warm paper `#E8E3D9`, a fine grain and an engineering grid (24 px cells,
  a heavier line every fifth), all CSS on `body`; the grain is an inline SVG data URI
  (`img-src data:` already allowed).
- **Palette, colour as state.** Ink `#1E1C18` (text, the "acting" chip, the footer),
  Graphite `#5B5549` (secondary text, 5.8:1), Rule `#C7BFB0`, Paper-light `#F3F0E9`
  (chips). Sage `#46735E` is the single "verified" colour (lit leaves, the current career
  stop, step 3, the contact band); it replaces signal yellow, and cobalt is retired.
  The TIA-598 strand colours stay, aged toward the paper, and still only code the five
  open-source categories.
- **The chip** is the one object: a raised tile with a 1.5 px ink outline, a top
  highlight and a soft shadow. Buttons, credential tags, sourced figures, durations,
  career stops, method steps, badges and the diagram nodes are all chips. Ink means it
  acts; sage means it is verified.
- **Type.** Instrument Sans (variable) for display and text, IBM Plex Mono for drawing
  labels, sourced figures, dates and literal commands; both self-hosted through
  Fontsource. Bricolage, Hanken and the JetBrains Mono subset are gone. Still no
  all-caps eyebrows, no numbered section labels, no middle-dot metadata strings.
- **The one memorable thing** is still the hero: the name very large on the bare sheet,
  next to the reference fabric from `agentic-netops` drawn as a lens of graph paper, the
  intent as the ink chip, spines, leaves and hosts as outlined chips on thin wires, and
  both leaves turning sage with their checks before "Verified on device". Opacity-only,
  stepped animation; the resting state is the finished state
  (`src/components/Fabric.astro`). Chip shadows in the SVG are flat offset shapes, not
  an SVG filter, for the reason under *Cost of the hero diagram*.
- **Layout.** Two inset panels (contact, in sage; the footer is ink). The method band is
  no longer a panel: its three steps are chips on one wire (ink, paper, sage), the hero's
  grammar flattened. The career route is chips hung on one wire. Everything else stays
  rows and rules on paper.
- **The mark** (`scripts/mark.mjs`): the three-node fabric path on an ink tile, the last
  node sage-light with the check. The social card (the sheet, the name, the hero drawing
  at rest) and the icons regenerate from it; the card is set in static Latin cuts of
  Instrument Sans and IBM Plex Mono (`scripts/assets`, OFL).
- **Portrait on drafting paper.** The photo keeps its baked cobalt panel but is shown as
  a print: monochrome warm (CSS filter), in a paper mount tilted 1.2°. The panel reads as
  a grey studio backdrop. Print drops the tilt.
- **Portrait.** `PORTRAIT` in `src/lib/site.ts`. Since 2026-11-18 it is the studio
  photo, cut out of its grey backdrop and set on a flat cobalt panel with the head
  rising above the panel's top edge. The suit is already ink and the shirt paper, so
  only the backdrop had to change for the photo to belong to the page; the red tie is
  left as the one warm note. The panel and its rounded corners are part of the image
  (transparent WebP), so it prints and needs no extra CSS. This is a fourth cobalt
  surface next to the three panels, accepted because it is a photograph, not a band.
  Tried and dropped: the fabric motif behind him (its lines met the head at ear and
  jaw height and turned to noise at 192 px), an ink ground (the suit disappears into
  it) and a mist ground (reads as an ID photo). Nothing about the person is retouched.
  The source photo, the cut-out and the render script stay outside the repository.
  With `PORTRAIT` unset, the slot shows a typographic place card.
- **Kept:** sourced figures next to every number, the print stylesheet, the strict CSP
  (no inline styles, one hashed inline script), and every URL and anchor.
- **Cost of the hero diagram.** Its first version animated SVG geometry (stroke
  offsets and transforms) and failed Lighthouse on the CI runner (0.74): on a slow,
  GPU-less machine it added about 2 s of style and layout. It now animates opacity only,
  in a few steps, inside a `contain: layout paint style` figure, which halves main-thread
  time on the home page. `text-wrap: balance`, the header blur and the `:has()` selector
  were removed in the same pass.
- **Still out (2026-12-01):** `text-wrap: balance` and the header backdrop blur, for the
  same CI-runner cost; the drafting-paper pass briefly reintroduced both and removed them.
- **Removed:** the theme toggle and dark theme, the dot grid, orb and glow cards, scroll
  reveals, and `content-visibility` on home sections (it made axe report phantom
  overlaps; Lighthouse performance stays at 0.96 to 0.98 without it).

## Information architecture

Home bands (research agent: experience, adopted): hero → proof → services (+ engagement
shapes) → method (the loop) → twin → work & publications (accordions) → open-source
ledger (grouped) → trajectory rail → certs & vendor band → FAQ → contact. Plus
`/services/[id]/` (one page per service from its Markdown file), `/about/` (trajectory,
certs, publications, CV PDF), `/404`.

**Old profile → practice:** CV bullet lists became outcome-led service pages; the
trajectory became a one-line-per-stop rail where each stop names the service it
de-risks; the job-title hero became the practice promise; the Open Source grid moved
from a homepage-wide dump to a **grouped ledger** (`network / agents / inference /
method / applied`) below the curated proof band — daily sync continues (below).
Kept: the demo video (now in the work band, lazy poster frame), publications, EN/ES/PT
band, the twin chat, the CV (as "Consultant profile, PDF").

## The lab twin

Ported from the previous site's widget to a bundled external script (CSP-safe):
XSS-safe linkification (model output never touches innerHTML), single-use Turnstile
tokens with reset-after-send, no-preflight POST (JSON body, no custom headers),
session id in sessionStorage, 30s abort. Reframed per the research synthesis: a
technical Q&A twin grounded in the public work — scope-stated, evidence-bound ("shows
its sources"), no-overclaim (disclosed as an AI agent; itself a served inference app
with telemetry), escalation CTA in the panel, and `data-twin-open` triggers on the
home band and service pages. Turnstile site key is public by design; the Worker
(ask.mairp.ai) was not touched.

## Stack

Unchanged from the template: Astro static, TypeScript strict, zero framework JS,
plain CSS with tokens, content collections with Zod, no `'unsafe-inline'` in the CSP
(styles and scripts external; the one inline theme-init is SHA-256-hashed by
`scripts/csp-hash.mjs`). CSP additions vs the template, all deliberate:
`script-src https://challenges.cloudflare.com` (Turnstile), `connect-src
https://ask.mairp.ai https://challenges.cloudflare.com`, `frame-src
https://challenges.cloudflare.com`, `media-src 'self'` (the demo video). JSON-LD is a
Person + ProfessionalService `@graph`.

## Cloudflare

Only the `mairp.ai` zone and the new Worker `mairp-site` are touched. The
`ask.mairp.ai` Worker and every other Worker/zone are untouched.

- Workers with static assets (as the template): `wrangler.jsonc` deploys `dist/` with
  `not_found_handling: "404-page"` and custom domains `mairp.ai` + `www.mairp.ai`;
  the Worker answers www → apex 301.
- **DNS cutover:** mairp.ai previously pointed at GitHub Pages (A records +
  www CNAME). Adding the Worker custom domains replaces those records. **Rollback**
  is re-creating: apex A ×4 → 185.199.108.153 / 185.199.109.153 / 185.199.110.153 /
  185.199.111.153, www CNAME → mairp.github.io (GitHub Pages keeps serving the old
  site; its repo is untouched).
- Zone settings applied conservatively (SSL Full strict, Always Use HTTPS, TLS 1.2
  min / 1.3, Brotli, HTTP/3). **HSTS deliberately not enabled** on this zone (unlike
  specstride.ai): mairp.ai has other subdomains (ask., vpn.) and HSTS-with-
  includeSubDomains is unnecessary risk here; revisit if desired.
- Deploys stay on the host (`~/.cf-admin.env`); CI builds and checks only.

## Performance (measured, and honestly)

Fixes made after the first build, in order of impact:

1. `text-wrap: balance` was on every h1–h4 (~50 balanced headings) → seconds of
   multi-pass layout on throttled mobile CPUs. Now h1/h2 only.
2. Glow cards carried live `transition: --edge` interpolation + resting halos on
   ~45 cards. Resting state is now cheap (static 40% edge, no resting shadow);
   halo and lift appear on hover/focus only.
3. Dot grids were live `radial-gradient` 12px tiles (hero + five raised bands).
   Now one pre-rasterized SVG tile per theme (`--dots-tile`), reused everywhere.
4. Repo cards dropped their per-card `.reveal` scroll timelines (23 fewer).

Measurements: **a11y / best-practices / SEO 100 in every run.** Mobile performance
varies with where it is measured: **94** on a quiet localhost run (TBT 140 ms,
FCP 1.8 s, CLS 0.018), and 58–80 in live-site runs from this shared host — the
dev machine's background load inflates Lighthouse's ×4 CPU simulation, and the
spread tracks host noise, not code (identical builds scored 65 and 80 back to
back). The authoritative gate is CI (GitHub runners, LHCI budget ≥ 95, like the
template); if CI flags it, the remaining known cost is Style & Layout from the
sheer card count on the ledger band — trim `.reveal` and halos further there.

## Deploy record

- 2026-10-07: Worker `mairp-site` created (dormant, routes out), then the two
  GitHub Pages CNAMEs (`mairp.ai` + `www.mairp.ai` → `mairp.github.io`, unproxied)
  were deleted, then `wrangler deploy` attached the custom domains (proxied) and
  cut traffic over. Verified: apex 200 with CSP, www → apex 301, all 9 pages,
  CV PDF, demo video (range 206), og.png, 404s; 53 external links all 200;
  axe clean both themes; no overflow at 390/768/1440.
- One propagation artifact: right after cutover, `og.png` flip-flopped 404/200
  for ~30 s while the new asset manifest rolled out across PoPs; it then settled
  at a stable 200 (cache HIT). No purge needed (the API token lacks purge_cache,
  which is fine).
- Zone settings applied via API: SSL Full, Always Use HTTPS, TLS 1.2 min + 1.3,
  Brotli, HTTP/3, automatic HTTPS rewrites. HSTS deliberately off (see above).
- **Rollback** (tested path, not exercised): delete the two Worker custom
  domains, re-create CNAME `mairp.ai` → `mairp.github.io` and CNAME
  `www.mairp.ai` → `mairp.github.io` (both unproxied). GitHub Pages serves the
  old site within minutes; its repo is untouched and its grid was last synced
  2026-10-07.
- 2026-11-18: studio portrait. The images ship as `portrait-2026.webp` and
  `portrait-2026-400.webp`; the previous `portrait.webp` and `portrait-400.webp`
  are removed, so those two URLs now return 404.

## Addendum (2026-10-07): vendor band updates

Owner-flagged omissions, closed same day: **loadbalancer.org (application delivery)**
added to the fluency band (site tokens + OG card) and to the two services where
ADCs are in scope — Agentic NetOps (LB tier sits in the automated fabric path)
and Critical-Network Security & Telemetry. Band stays text-only, CV-backed,
no logo soup.

## Addendum (2026-10-07): the AIOps/CloudOps gap

The owner flagged that the six-service architecture had no dedicated AIOps/CloudOps
offering — even though the site description promised "agentic NetOps/CloudOps" and
the evidence pack carries it (the research synthesis had folded CloudOps into the
agent-platform line as a killed overlap). Added **"Agentic CloudOps & AIOps — Signal
to Action"** as service 2 (order 2; the rest shifted down): event-driven operations —
alert → agent diagnosis → guarded remediation → **verified resolution** — over
Kubernetes-first platforms and bare-metal hypervisor estates, with GitOps DR and
progressive autonomy (suggested actions → approval-gated → proven-safe auto-remediation).

Evidence anchors: `agent-observability-stack` (telemetry backbone), `agentic-ops-bench`
(AIOps task benchmark), `kind-cilium-hubble-cluster`, `agentic-netops` (operator
discipline ported from fabric to platform), plus anonymized categories (guarded
agent-operated control planes with GitOps DR; fleet orchestration at scale). The
"Agent-Fleet Platform Build" engagement became "AIOps & Agent-Platform Build" with a
matching deliverable. Seven services render 3+3+1 in the home grid — accepted.

## Open-source ledger sync

`/root/portfolio-sync` (daily cron) now writes `src/content/repos.yaml` in this repo
(the old target — a marked region of `mairp.github.io/index.html` — is retired with
that page) plus the twin's knowledge base (unchanged). Per-repo `category` (network /
agents / inference / method / applied), descriptions, pins and ordering live in its
`overrides.json`. When the site file changes, the pipeline commits this repo **and
runs `npm run deploy` on the host** so the live grid stays current without any deploy
token in GitHub. Identical GitHub state → byte-identical file → no spurious commits.

## Shorter home page (2026-12-25)

The owner asked for the same review as specstride.ai, applied with the reviewer's own criteria. The home page went from about 2,900 to about 2,200 words.

- **Ways to engage removed.** Seven service lines plus six engagement shapes made 13 offers that overlapped ("Fractional" was in both). The services intro now says it in one line: fixed-scope phases priced up front, or a retainer. `engagements.yaml` and its collection are gone; git history keeps them.
- **The ledger shows the three lead repositories per line of work** (repos.yaml order, pinned first), with "See all N repositories on GitHub". Star counts of 1 to 4 are no longer shown: they weakened the evidence instead of adding to it. repos.yaml and the daily sync are unchanged.
- **Certifications:** the home page shows seven badges that back the services (NVIDIA ×2, CCIE SP, CKA, CCNP Automation, CCNP DC, Nokia DCF); `/about/` keeps the whole wall (`CertBadges only=…`).
- **FAQ: six questions instead of nine.** Removed "build or advise", "vendor X" and "who controls the automation", which repeated the proof, certifications and method bands. The quantum answer is shortened.
- **Hero:** the "who" line no longer repeats Abu Dhabi, which the kicker already says.
- **Specstride role names** follow specstride.ai: "reviewer", not "critic" (method band here; repo descriptions through `portfolio-sync/overrides.json`).
