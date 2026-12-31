# Project handoff and TODO

## Rezumind

[Public app](https://rezumind.vercel.app/) · Documentation only; implement the app in its own source checkout, not in this portfolio repository.

### What was verified

The deployed dashboard source, `src/app/dashboard/page.tsx`, renders an empty state saying the résumé builder is coming next. The inspected deployment includes a marketing page, Google sign-in integration, and the dashboard shell. It does **not** include the résumé form or upload, job-post tailoring, ATS scoring, checkout, or PDF/DOCX export. The public landing page currently describes functionality beyond the deployed implementation. The browser reached the Google sign-in page; authenticated sign-in and the live database were not verified here. The source checked was the production Vercel snapshot, not the latest local working tree.

### Next milestone: one complete résumé flow

- [x] Inspect the deployed source and identify the missing builder.
- [ ] Locate the current Rezumind checkout and read its `AGENTS.md` and `docs/PLAN.md`. Compare it with the deployed snapshot before changing anything. Keep any existing uncommitted work intact.
- [ ] Verify Google sign-in and the OAuth callback in an authorized test account. Verify access is limited to the signed-in user's own data.
- [ ] Add a manual résumé form with validation, then a field for the job post. Use fictional test data. Save and reload a draft under the signed-in user.
- [ ] Add a tailored draft that only uses facts the user supplied. Show proposed edits before applying them; never invent credentials, experience, dates, metrics, or references.
- [ ] Add a one-page, text-selectable PDF export with a clear overflow warning. Do not silently shrink or cut content to make it fit.
- [ ] Test sign-in → create → save/reload → tailor → review → download in a preview deployment. Record the commit, preview URL, test results, and any unverified steps here before promoting.
- [ ] Align landing-page claims with verified features. Keep upload, ATS scoring, Word export, and payments out of the first milestone unless explicitly approved.

### For the next agent

Update this checklist when a step actually passes. Keep exploratory work separate from production. Do not use a real résumé in tests without approval. Chester's published portfolio résumé is the source of truth for his personal résumé; do not change it or send it anywhere as part of Rezumind work.
