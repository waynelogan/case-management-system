# PRD: HakiTrack ACC — AI-Assisted Case Management System (Hackathon MVP)

## 1. Objective & Scope
Build a single-process, local-first Next.js full-stack prototype demonstrating the end-to-end "Citizen-to-Commissioner" complaint workflow for Kenya's Advocates Complaints Commission (ACC) under Part X of the Advocates Act (Cap 16) and Section 35 of the Data Protection Act, 2019.

### Out of Scope (Do Not Build)
- User authentication/login screens (use a top navigation role switcher: `Citizen Intake` | `ACC Officer Workbench` | `Gazette Dashboard`).
- External cloud databases (persist state in a local JSON file `.data/db.json` with automatic fallback to in-memory seed state so read/write works reliably across reloads).
- Live OCR engines (provide 3 clickable sample evidence attachments with pre-extracted text: M-Pesa transfer receipt, insurance settlement discharge voucher, and advocate demand letter).
- Binary PDF libraries (use a print-styled HTML legal document modal with `window.print()`).

---

## 2. Architecture & Tech Stack
- **Framework:** Next.js 14/15 (App Router), TypeScript (`strict: true`), Tailwind CSS, shadcn/ui components, Lucide icons.
- **Persistence:** Lightweight repository layer (`src/lib/store.ts`) reading/writing `.data/db.json`, initialized from `src/data/seed.ts`.
- **AI Layer:** Single structured-output LLM endpoint (`POST /api/triage`) with deterministic fallback mock mode if `OPENAI_API_KEY` / `GEMINI_API_KEY` is absent or rate-limited during the live demo.
- **Messaging:** Live Twilio WhatsApp Sandbox webhook (`POST /api/webhooks/whatsapp`) returning TwiML XML, sharing the exact same `processComplaint()` service used by the web form and in-browser simulator.

---

## 3. Functional Requirements

### FR-1: Shared Multichannel Intake (`processComplaint`)
- **Web Form (`/`)**: Bilingual UI toggle (`English` / `Kiswahili`), fields for Complainant Name, Phone (`+254...`), National ID, Respondent Advocate Name, Amount Withheld (KES), Grievance Narrative, and clickable Sample Evidence Attachment.
- **One-Click Demo Presets**:
  1. *Preset A (Kiswahili Quack Trap):* Submits a Kiswahili complaint against an unregistered individual ("Wakili Brian Otieno").
  2. *Preset B (Urgent Client-Money Repeat Offender):* Submits an English complaint against active advocate "Adv. Collins Mwangi" for withholding KES 1,250,000 in motor accident settlement funds.
- **Twilio WhatsApp Webhook (`POST /api/webhooks/whatsapp`)**:
  - Parses `application/x-www-form-urlencoded` payload (`Body`, `From`, `ProfileName`).
  - Extracts advocate name, KES amount, and narrative (via lightweight regex + LLM extraction).
  - Runs `processComplaint()` and responds synchronously with `Content-Type: text/xml` TwiML confirming either immediate mandate rejection or case registration with tracking ID and urgency level.

### FR-2: Deterministic Practising-Status Mandate Gate
- Before invoking any LLM, look up the named respondent in the local `advocates` table (fuzzy match on name/P105 number).
- If `status !== 'ACTIVE'` (`UNREGISTERED` or `SUSPENDED`):
  - **Do not** call the LLM (saves tokens and latency).
  - **Do not** add the file to the active ACC backlog.
  - Return status `RETURNED_OUT_OF_MANDATE` with a plain-language English/Kiswahili notice directing the citizen to the Directorate of Criminal Investigations (DCI) for fraud/impersonation or the LSK Secretariat.

### FR-3: Local PII Masking & Grounded AI Triage
- **PII Redactor (`src/lib/redact.ts`)**: Deterministically masks Kenyan phone numbers (`+2547...`, `07...`, `01...`), 7–8 digit National IDs, and complainant/advocate names into placeholders (`[COMPLAINANT_NAME]`, `[PHONE_1]`, `[NATIONAL_ID]`, `[ADVOCATE_NAME]`) *before* sending text to the LLM.
- **Structured AI Triage**: Returns strict JSON:
  - `category`: `'WITHHOLDING_CLIENT_FUNDS' | 'UNRENDERED_SERVICES' | 'OVERCHARGING' | 'FAILURE_TO_ACCOUNT'`
  - `urgencyScore`: `1` to `100`
  - `urgencyLevel`: `'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'`
  - `recommendedTrack`: `'SECTION_60_REFERRAL' | 'FEE_NOTE_TAXATION' | 'RECONCILIATION'`
  - `statutoryBasis`: Exact section of Advocates Act (Cap 16) or 2003 Rules
  - `rationale`: Concise 2-sentence explanation citing the statutory rule
- **Repeat-Respondent Engine**: Queries historical cases for the same `advocateId`. If `priorComplaints >= 2`, automatically attaches a `REPEAT_RESPONDENT` flag and escalates recommended track to `SECTION_60_REFERRAL`.

### FR-4: Section 35 Human-in-the-Loop Officer Workbench (`/workbench`)
- Polls `/api/cases` every 3 seconds so incoming WhatsApp messages appear live without manual refresh.
- Displays case queue sorted by `urgencyScore` descending, highlighting `CRITICAL` client-money files and `REPEAT_RESPONDENT` badges.
- **Privacy Inspector Drawer/Modal**: Shows side-by-side comparison of raw citizen text vs. the redacted prompt sent to the LLM.
- **Section 35 Decision Gate**:
  - AI recommendation is visibly locked (`PENDING_HUMAN_SIGN_OFF`).
  - Officer must click **Confirm AI Track** or **Override Track** (requiring a mandatory override reason).
  - Submitting writes an immutable entry to `case.auditLog` (`timestamp`, `officerName`, `aiSuggestedTrack`, `finalTrack`, `action`, `reason`), sets `status = 'ACTIVE_HUMAN_APPROVED'`, and starts a live **14-day statutory fee-note countdown** (`deadlineAt = now + 14 days`).

### FR-5: Section 60(1) Referral Pack & Kenya Gazette Dashboard (`/gazette`)
- **Referral Pack Generator**: On approved cases, clicking **Generate Section 60(1) Referral Pack** opens a formatted legal charge sheet and chronology citing Part X of the Advocates Act (Cap 16), ready for LSK Secretariat transmission or `window.print()`.
- **Gazette & Management Dashboard**: Displays real-time KPIs seeded with ACC baseline context (3,433 historical pending baseline + live session deltas, total KES at stake, average triage time, and an auto-generated Section 53(9) *Kenya Gazette* quarterly summary table).