# DESIGN_SYSTEM.md — Anti-Generic / Civic-Legal UI Guidelines

Follow these rules strictly when generating all UI components and pages. Your goal is to build an authentic, high-trust Kenyan public-sector legal workbench (inspired by GOV.UK Design System, Kenya Law, and Stripe's operational dashboards)—**never** a generic dark-mode SaaS landing page or cliché AI dashboard.

---

## 1. Visual Banned List (Never Use These AI Tropes)
- **NO purple, indigo, or neon cyan accents.** Do not use `indigo-600`, `violet-500`, or glowing gradients anywhere.
- **NO dark-mode default or glassmorphism.** Avoid `backdrop-blur`, translucent cards over colorful blobs, or dark slate backgrounds. Legal case officers read dense documents in bright offices.
- **NO decorative hero sections, floating sparkles, or robot/brain icons.** Never put a sparkles icon (`✨`) next to AI buttons; use neutral operational labels like `Triage Proposal` or `Statutory Analysis`.
- **NO multi-column Bento grids with rounded-3xl cards and heavy drop shadows.** Use crisp `1px` borders and flat surfaces.
- **NO generic placeholder copy** ("Empowering justice with cutting-edge AI...", "Lorem ipsum", "John Doe"). Use authentic Kenyan legal terminology (*Advocate*, *Practising Certificate*, *Fee Note Taxation*, *Section 60(1) Referral*, *Kenya Gazette Notice*).

---

## 2. Color Palette (Kenyan Civic & Judicial Tokens)
Use a high-contrast, paper-and-ink palette grounded in official Kenyan statutory publications:

- **Canvas & Surfaces:**
  - App Background: Warm off-white / archival paper (`#F8F7F4` or `bg-stone-50`)
  - Card / Document Surface: Crisp white (`#FFFFFF` or `bg-white`) with a solid `1px` border (`border-stone-300`)
  - Subtle Table Header / Well: `#F1EFEA` (`bg-stone-100`)
- **Primary Ink & Brand:**
  - Primary Text: Deep charcoal ink (`#18181B` or `text-zinc-900`)
  - Secondary Text: Muted slate (`#52525B` or `text-zinc-600`)
  - Primary Action / Official Header: Deep Judicial Forest Green (`#0F3D2E` / hover `#16523E`) — evokes Kenyan civic institutions without looking like a startup.
- **Semantic Status Badges (Muted, High-Legibility Pills with 1px Borders):**
  - `CRITICAL` / `RETURNED_OUT_OF_MANDATE`: `bg-red-50 text-red-900 border-red-300`
  - `PENDING_HUMAN_SIGN_OFF` / `HIGH`: `bg-amber-50 text-amber-900 border-amber-300`
  - `ACTIVE_HUMAN_APPROVED` / `ACTIVE`: `bg-emerald-50 text-emerald-900 border-emerald-300`
  - `SECTION_60_REFERRAL`: `bg-zinc-900 text-stone-50 border-zinc-900`

---

## 3. Typography & Data Formatting
Pair authoritative editorial headings with clean operational UI text and tabular numbers:

- **Headings & Official Legal Documents:** Use a classic serif font (`Georgia`, `Source Serif 4`, or `Merriweather` via `next/font/google`) for page titles, the top institutional header, and the printable Section 60(1) Charge Sheet / *Kenya Gazette* table.
- **UI Controls, Forms & Tables:** Use `Inter` or `IBM Plex Sans`.
- **Monospace Metadata:** Use `JetBrains Mono` or `font-mono` for Case Numbers (`ACC/2026/0841`), P.105 Advocate Roll Numbers (`P.105/11482/16`), statutory sections (`s.60(1)`), and audit timestamps.
- **Tabular Numerals:** Apply `tabular-nums` to all KES currency amounts (`KES 1,250,000.00`), urgency scores, and 14-day statutory countdown timers so columns align cleanly.

---

## 4. Layout & Structural Rules
1. **Institutional Top Bar:** Build a crisp, single-row top header (`border-b-2 border-[#0F3D2E] bg-white`) featuring an official-looking text emblem (**REPUBLIC OF KENYA | Advocates Complaints Commission — Case Management & Triage Registry**) on the left, and a simple underlined tab bar (`1. Citizen Intake` | `2. Officer Workbench (Sec. 35)` | `3. Gazette & Metrics`) on the right.
2. **Sharp Corners & Tactile Borders:** Restrict border radius to `rounded-sm` (`2px`) or `rounded-md` (`6px`) maximum. Avoid `rounded-xl` or `rounded-2xl` on containers. Prefer `border border-stone-300` over `shadow-md` or `shadow-lg`.
3. **High-Density Split-Pane Workbench (`/workbench`):**
   - Left Pane (`35%` width): Compact, scannable queue list separated by `1px` dividers (`divide-y divide-stone-200`), showing Case ID, Respondent Name, KES amount, and status tag.
   - Right Pane (`65%` width): Structured legal dossier layout with clear horizontal rules (`<hr className="border-stone-200" />`), separating **Complainant & Mandate Verification**, **PII-Masked AI Triage Analysis**, **Mandatory Section 35 Human Sign-Off Box**, and the **Immutable Audit Trail**.
4. **Printable Legal Paper Styling:** Inside the Section 60(1) Referral Pack modal and *Kenya Gazette* view, style the container like a formal government gazette notice—centered uppercase serif header, horizontal double rule, structured legal clauses, and a signature block at the bottom—with `@media print` rules that hide navigation chrome when printing.

---

## 5. Micro-Interactions & Restraint
- **No bouncy animations or gratuitous transitions.** Use instant state changes or subtle `150ms` border/background transitions.
- **Explicit Human-Control Affordances:** Make the Section 35 sign-off box visually distinct with a solid left accent border (`border-l-4 border-amber-600 bg-amber-50/40`) before approval, shifting to `border-l-4 border-emerald-700 bg-emerald-50/30` once a Commissioner confirms or overrides the track.
- **Empty & Loading States:** Use plain, utilitarian text (`"Retrieving LSK Practising Roll..."`, `"No pending files awaiting Section 35 sign-off."`) instead of cute illustrations.