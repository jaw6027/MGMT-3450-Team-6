# Client handoff and final review

Start with [Laura’s quick-start guide](docs/handoff/index.html). Download and extract the repository ZIP, then open that file in a browser; its app links point to the other extracted `docs` pages. A hosted copy is available only after the repository’s Pages deployment succeeds and is verified. For a local HTTP preview, run `python3 -m http.server 4190` from the repository root and open `http://127.0.0.1:4190/docs/handoff/`.

## Current status

Woods’s December 2 group feedback says the four requested prototype areas are well covered and identifies real-data client handoff and a short transfer guide as the next refinements. The guide now explains inquiry handling, independent workspaces, marketing-to-CRM import, version references, backups, and a client walkthrough.

Laura’s November 18 email confirms Kern County oilfield buyers and comparisons between original cactus material and PVC/backing modifications. It does not supply specific buyer records or measured material results. Those remain client inputs; demo and classroom data must remain identified as fictional. No client acceptance or course submission is established by this checklist.

## Proposed teammate contributions

These are suggested roles for coordination, not assignments already agreed to or completed.

| Person | Concrete task | Evidence to return |
| --- | --- | --- |
| Alejandro | Follow the quick-start guide in a fresh browser profile. Open all four apps, create a PRACTICE ONLY customer, exercise the sample comparison, download backups, and review a website draft without sending. | Steps tried, results, confusing labels, and screenshots with private information removed. |
| Al | Independently check backup/recovery and the marketing-to-CRM transfer in a disposable browser profile. Preserve any existing data first. | Source/destination counts, whether conversation history survives CRM JSON restore, and any duplicate/import confusion. |
| Oshea / team | Review findings, make needed fixes, and coordinate the walkthrough with Laura. | Fixes and validation results; dated walkthrough notes. |
| Laura + team | Supply/verify actual buyer research, baseline/modified versions, and measured results; confirm public contact details and complete the walkthrough. | Verified inputs and her acceptance or requested changes. |

## Final review checklist

- [ ] Alejandro and Al have confirmed access and agreed on their tasks.
- [ ] A teammate has followed the guide independently and returned findings.
- [ ] Received inquiry → CRM and marketing → CRM workflows have been demonstrated, with manual updates understood.
- [ ] Each workspace’s personal backup has been downloaded and restored successfully in a disposable profile.
- [ ] Laura has supplied or reviewed the actual buyer/material/test records, with sources and unknowns identified.
- [ ] Laura has completed the first walkthrough and her feedback has been recorded.
- [ ] Laura has confirmed the public business contact and any content approved for publication.
- [ ] If hosted access is used, the final deployed URLs have been opened successfully.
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

## Validation for this documentation update

- `npm test`: all 52 tests passed.
- Static guide checks: unique section IDs, internal section links, and all four relative app-file links passed. `git diff --check` passed.
- Browser walkthrough tests could not run in this environment: the installed Chromium wrapper points to a missing executable, and the browser download was blocked with HTTP 403. No browser walkthrough or live Pages deployment is claimed by this update. Teammate and client checks above remain open.
- This update adds the guide and review checklist and links them from the README; application code and saved-data formats are unchanged.
