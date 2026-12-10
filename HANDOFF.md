# Client handoff and final review

Start with [Laura’s quick-start guide](docs/handoff/index.html). Open the [current main branch](https://github.com/jaw6027/MGMT-3450-Team-6/tree/main), choose **Code → Download ZIP**, and extract the whole folder, then open that file in a browser; its app links point to the other extracted `docs` pages. A hosted copy is available only after the repository’s Pages deployment succeeds and is verified. For a local HTTP preview, run `python3 -m http.server 4190 --bind 127.0.0.1` (Windows: `py -m http.server 4190 --bind 127.0.0.1`) from the repository root and open `http://127.0.0.1:4190/docs/handoff/`.

## Current status

Woods’s December 2 group feedback says the four requested prototype areas are well covered and identifies real-data client handoff and a short transfer guide as the next refinements. The guide now explains inquiry handling, independent workspaces, marketing-to-CRM import, version references, backups, and a client walkthrough.

Laura’s November 18 email confirms Kern County oilfield buyers and comparisons between original cactus material and PVC/backing modifications. It does not supply specific buyer records or measured material results. Those remain client inputs; demo and classroom data must remain identified as fictional. No client acceptance or course submission is established by this checklist.

## Teammate review evidence

Email reports reviewed December 9, 2026. These are teammate-reported results, not new tests performed by this documentation update. All reported records were fictional practice data.

| Reviewer | Report | Status |
| --- | --- | --- |
| Alejandro, December 3 | Opened all four apps in a fresh profile. Marketing and CRM records survived reloads, including a CRM conversation. Compared baseline/changed product samples with the test left Planned. Reviewed an unsent website draft and inspected all three backups. | Independent guide review reported complete. |
| Al, December 6 | Restored a CRM JSON backup and confirmed the customer and conversation returned. Imported a marketing lead into CRM, then repeated the import: zero new accounts and the known lead ID skipped. | CRM recovery and marketing-to-CRM duplicate handling reported successful. |
| Oshea, December 9 | Applied Alejandro’s feedback: direct branch ZIP link, local-server fallback, explicit save/reopen/log-conversation instructions, and natural inquiry wording. | Changes recorded in this PR. See validation below. |
| Laura + team | Actual buyer/material inputs, public contact approval and client walkthrough. | Pending. No reply to the December 2 handoff request was found in the reviewed email. |

## Final review checklist

- [x] Alejandro and Al have confirmed access and completed their reported tasks.
- [x] A teammate has followed the guide independently and returned findings.
- [x] Marketing → CRM import and duplicate handling have been reported successful.
- [x] CRM complete JSON recovery has been reported successful, including conversation history.
- [x] Marketing and product-notebook complete backups were restored successfully in fresh automated browser sessions on December 10 using fictional fixtures. Product recovery included an attached report.
- [x] A simulated inquiry → CRM rehearsal passed on December 10: prepare an unsent website draft, manually create/save the customer, reopen View, log the fictional inquiry and confirm persistence after reload. No real inquiry was received or sent.
- [ ] Laura has supplied or reviewed the actual buyer/material/test records, with sources and unknowns identified.
- [ ] Laura has completed the first walkthrough and her feedback has been recorded.
- [ ] Laura has confirmed the public business contact and any content approved for publication.
- [ ] If hosted access is used, the final deployed URLs have been opened successfully.
- [x] Oshea authorized merging PR #2 on December 10. GitHub confirms the PR is merged and closed; the guide is on main.
- [ ] The team has checked Canvas for the exact submission format/deadline and submitted the required deliverables.

## Walkthrough record (complete when performed)

- Date and participant:
- App/file version used:
- Actual or clearly labeled practice data used:
- Tasks attempted and observed results:
- Confusing steps or bugs:
- Fix owner and next action:
- Laura’s acceptance or requested changes:

Do not check these boxes based only on automated tests. Keep real customer information, confidential compositions, reports, and private backups out of public repository commits.

## Validation updated December 10, 2026

- `npm test`: all 52 tests passed.
- `npm run build:venture:pages`: passed, regenerating the committed standalone customer website from the updated source.
- Static guide checks: unique IDs, internal section anchors, all relative file links, the review-branch link and the local-server/CRM instructions passed.
- Inquiry checks: all three conversation topics produced readable messages with matching encoded mailto bodies. The sample topic now says “I’d like to discuss glove samples with you.” No email was sent.
- `git diff --check`: passed.
- Browser checks now pass using a temporary test-only Chromium binary from `@sparticuz/chromium` (the normal launcher remained unavailable). Six existing browser suites passed: customer website, website brief, product notebook, marketing sharing/recovery, CRM import and CRM accounts/recovery. An additional fictional inquiry-to-CRM rehearsal and handoff app-link check passed.
- All three workspaces were exercised locally. Cloud requests in the marketing suite were mocked. No live email was sent, and no actual client acceptance is claimed.
- GitHub reports `has_pages: false` as of December 10. Hosted URLs are not offered as working; download the main branch ZIP and use the local guide.
- Application data formats and saved records are unchanged. The inquiry wording fix is present in source and in the regenerated website.
