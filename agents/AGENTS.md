# AGENTS.md — Engineering Guardrails & Token Optimization Rules

## 1. Coding Agent Token-Reduction Protocol
Follow these rules strictly to minimize context bloat and completion tokens:
1. **Batch File Generation:** Generate types, seed data, and core utilities in complete, self-contained files in single passes. Never output partial placeholder snippets (`// TODO: implement`).
2. **Never Read Unnecessary Paths:** Do not inspect `node_modules/`, `.next/`, `package-lock.json`, or `public/` assets unless explicitly debugging a missing package.
3. **Targeted Edits Over Full Rewrites:** When fixing a bug in an existing file, read only the relevant lines and apply a minimal diff rather than regenerating the entire file.
4. **Concise Terminal Output:** Pipe verbose build/test logs to tail (`npm run verify 2>&1 | tail -n 30`) so stack traces do not flood your context window.

## 2. Runtime LLM Token-Reduction Architecture (Inside the App)
Implement all four runtime optimizations in `src/lib/`:
1. **Pre-LLM Deterministic Short-Circuit:** Run `checkPractisingStatus()` before calling the LLM. Out-of-mandate complaints (`UNREGISTERED` / `SUSPENDED`) exit immediately with zero LLM tokens spent.
2. **Regex PII Masking (Zero Extra LLM Calls):** Mask names, phones, and IDs in `src/lib/redact.ts` using pure TypeScript regexes before constructing the prompt.
3. **Distilled Statutory Context (~320 Tokens):** Do NOT load full PDFs or statutes into the prompt. Use the compact statutory lookup block in `src/lib/statutes.ts` covering Sections 53, 57, 60(1) of the Advocates Act (Cap 16) and the 14-day fee-note rule.
4. **Constrained Structured Output:** Set `temperature: 0`, `max_tokens: 450`, and enforce strict JSON schema keys so the model returns compact JSON without conversational filler.

## 3. Required Quality & Smoke-Test Scripts (`package.json`)
Ensure `package.json` defines these exact scripts and run `npm run verify` before finishing:
- `"typecheck": "tsc --noEmit"`
- `"lint": "next lint"`
- `"test:smoke": "npx tsx scripts/smoke-test.ts"`
- `"verify": "npm run typecheck && npm run lint && npm run test:smoke"`

## 4. Resilience Requirement
If `OPENAI_API_KEY` (or `GEMINI_API_KEY`) is missing or an API call times out (>6s), `src/lib/triage.ts` MUST automatically fall back to a deterministic rule-based classifier so the live hackathon demo never crashes offline.