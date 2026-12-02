# Cloud fieldnotes · ACE Practice

[Take the practice exam](https://ace-practice.onrender.com/)

Five unofficial, untimed Google Cloud Associate Cloud Engineer practice sets: **Version 1**, the existing 40 original scenarios, and **Version 2**, 30 faithfully selected PDF questions matching concepts in mock questions 1–50. **Version 3** contains 30 unused PDF questions: its original 19 within mock 1–60 (9 matching 50–60 and 10 matching 1–49), followed by 11 matching Day 5 mock 61–75. See [Version 3 selection and source review](VERSION_3_NOTES.md). **Version 4** adds 17 faithful unused PDF questions for Days 5–6 (9 / 8). After full-PDF task, duplication and current-behavior review, 13 of the requested 30 slots remain unfilled; no repeated or unrelated questions were added. See [Version 4 selection and exclusions](VERSION_4_NOTES.md). **Version 5** now contains **30 questions for Days 7–8 (15 / 15)**: its 11 unchanged selected PDF excerpts plus 19 original questions based on the actual study discussions. The entire set uses a new fixed mixed order. The expansion uses content `ace-v5-2026-12-02-expanded` and resets only the previous Version 5 attempt without archiving it. See [Version 5 source review and coverage](VERSION_5_NOTES.md) and [the complete audit](VERSION_5_SELECTION_AUDIT.json). Choose a version above the progress strip. Each version keeps its own answers, confirmed results, score, flags and position. Version 1 retains its existing content version and browser storage key, so its saved attempt is preserved. The November 24 Version 3 content update resets only the saved Version 3 attempt; old results are not archived. It is not comprehensive ACE coverage, an official Google exam, or a predictor of certification results. The full source exams and PDFs are not included. Version 2 contains only the requested selected question excerpts and four original command-choice images. See [Version 2 selection and coverage](VERSION_2_NOTES.md).

## Taking the exam

Each question is independent. Choose an answer (or two for the explicitly marked five-choice questions in Versions 2 and 4), then use **Confirm answer** beside **Clear selection** to reveal that question’s result and explanations immediately. You can change or clear a choice before confirming it. Confirmed answers are locked, while other questions remain available to answer independently. There is no whole-exam submission step.

Navigate with Previous/Next or the question map. Flag questions and filter to unconfirmed, incorrect, unanswered or flagged questions. Progress and accuracy count confirmed questions only. Restart clears only the selected version and requires confirmation; Cancel or Escape preserves the attempt. Existing saved selections are preserved when upgrading from the previous exam mode.

**Answers, flags, position and results are saved locally to one device, browser, browser profile and site origin. They do not sync across devices.** Private browsing, clearing site data, or a content version change may reset the attempt. If storage is unavailable, a warning appears and progress lasts only while the page remains open. With multiple tabs, the last saved tab wins.

Native radio buttons support Tab, arrow keys and Space. Controls have visible focus indicators, dialogs support Escape, and accessible navigator names identify status without depending on color. There is no timer.

## Run locally

Use an HTTP server because questions are loaded with fetch; do not open index.html directly as a file:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open http://127.0.0.1:4173. Taking the exam requires no installation, API key, paid backend, external fonts, analytics or external scripts. A connection is required to load the site; offline use is not promised. Documentation links open on Google's site.

Development checks use Node.js 22 or later and no npm packages:

```sh
npm test
npm run build
```

The build copies an explicit allowlist of eleven website files plus seven required source images into `dist/`, excluding tests, documentation, Git metadata and unrelated materials.

## Update content

Edit `questions.json` for Version 1 or `questions-v2.json` for Version 2, `questions-v3.json` for Version 3, `questions-v4.json` for Version 4, or `questions-v5.json` for Version 5. A question contains a stable `id`, a maintainer `source` reference (Version 2 includes PDF filename, original number, pages and printed key), a `topic`, a self-contained `question`, `options` with individual `explanation` values, a zero-based `answer` index (or an index array for choose-two), and official `docs` links. Index 0 is A; index 4 is E. Versions 2–5 also record `conceptRefs`, optional `reviewNote`, and image/transcription fields for original command choices. Version 5 discussion originals use `source.kind: "discussion-original"` and a source title rather than invented PDF numbers/pages; both provenance types appear only after confirmation.

Preserve the source’s answer count and choice order. Score choose-two with exact-set matching and no partial credit. Verify current official documentation, especially IAM scope and service deprecations. The fixed mixed topic order keeps saved attempts stable; Version 1 answer positions occur ten times each; Version 2 keeps the PDF option order without rebalancing. If changing that balance intentionally, update the matching test. Bump only the affected set’s top-level `version` whenever question meaning, order or answer indices change: old attempts for that set are rejected rather than scored against a different key. The other sets are unaffected. New Version 5 keeps all four previous content files, content versions and saved attempts unchanged. Update `reviewed` after a content review. See [CONTENT_NOTES.md](CONTENT_NOTES.md) for coverage and modernization.

Answers and explanations are hidden in the interface until that question is confirmed. Like any static self-study site, its downloadable source contains the answer key; it is not a secure assessment system.

## Deploy with Render (preferred hosting)

The existing Render site is [ace-practice.onrender.com](https://ace-practice.onrender.com/). Keep this deployment and repository for future versions.

Connect Render to your GitHub account and select `AliAbdullah7/ace-practice` from the connected repository list. Do not use Render's **Public Git Repository** URL-only option: automatic deployments require a connected Git provider.

Use these settings when creating a **Static Site**:

| Setting | Value |
| --- | --- |
| Branch | `main` |
| Root Directory | Leave empty (the website is at the repository root) |
| Build Command | `npm test && npm run build` |
| Publish Directory | `dist` |
| Auto-Deploy | **On Commit** |

Click **Deploy Static Site** (or **Create Static Site**, depending on the dashboard). Render runs the checks, creates `dist/` and publishes that directory. The resulting `onrender.com` URL stays the same for future updates. If you have already created the site, change its existing settings instead of creating a duplicate.

`render.yaml` records the equivalent settings for optional Blueprint setup. Adding that file alone does not create a Render service or configure a service created manually; use the dashboard values above for a manually created site. No backend, start command or secret is needed.

### Future question sets on the same site

When requesting another set, specify the concepts or source question range. Preserve existing sets and storage keys unless replacement is explicitly requested. Update the relevant content file, verify answers, run checks and push to `main`. Render automatically rebuilds the same site. A version selector uses independent browser keys; restarting a version does not erase another version’s attempt.

Official references: [Render static sites](https://render.com/docs/static-sites), [automatic deployments and connected Git provider requirement](https://render.com/docs/deploys).

## GitHub Pages (existing alternative)

`.github/workflows/pages.yml` runs checks and publishes after pushes to `main`, or a manual workflow dispatch. It uses GitHub's official Pages actions with scoped permissions and needs no token secret.

1. Open repository **Settings → Pages** and select **GitHub Actions** as the source.
2. Push to `main`, or run **Actions → Test and deploy practice exam → Run workflow**.
3. Wait for both jobs to succeed; the deployment environment links to the live site.

The repository and Pages site are public. Commit only this website and necessary project files. Do not copy full source mocks, PDFs, credentials or study directories into it. Publish only explicitly requested excerpts and their necessary assets. If adapting to an existing repository, preserve unrelated content and adjust deployment paths deliberately. Relative asset paths support a project URL such as `/ace-practice/` with no custom domain or server routing.

See [TESTING.md](TESTING.md) for verification. Version 1 was reviewed November 12, Version 2 November 16, Version 3 November 24, Version 4 November 26, and Version 5 December 2, 2026; product behavior can change.
