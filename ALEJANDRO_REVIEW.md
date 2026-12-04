# Alejandro’s handoff walkthrough

**December 3, 2026 · Practice only**

I tested the [quick-start guide](docs/handoff/index.html) from [draft PR #2](https://github.com/jaw6027/MGMT-3450-Team-6/pull/2) at commit [`2fb6749`](https://github.com/jaw6027/MGMT-3450-Team-6/commit/2fb6749f1913fffa7dde497fab465a4dcccdeb2d). I downloaded and extracted the branch ZIP and used a separate Chromium profile. Every record I entered was fictional and labeled **PRACTICE ONLY**.

## What I tried

| App | Steps and results |
| --- | --- |
| Marketing dashboard | Used **Add lead** to create one fictional lead. It survived a reload, and the complete personal JSON backup contained the lead. |
| Customer relationships | Used **My customers → Add customer** to enter a fictional oilfield buyer with a follow-up date and next action. I saved and reopened the account to log a fictional conversation. The account and conversation survived a reload and were both in the backup. [CRM screenshot](handoff-evidence/alejandro/01-crm-conversation.png) |
| Product notebook | Used **My project → Add a sample** to create a fictional cactus baseline. Under **Sample details & changes**, I used **Add changed version** to link a hypothetical backing variation to it. I recorded an abrasion check as **Planned** and left the result blank. **Compare with baseline** showed both samples and no completed numerical results. Both samples and the planned test survived a reload and were in the backup. [Comparison screenshot](handoff-evidence/alejandro/02-product-comparison.png) |
| Customer website | Selected **Sample discussion**, used **Prepare my message**, and reviewed the fictional draft in the browser. The message remained unsent, the email app stayed closed, and reloading cleared the draft. [Draft screenshot](handoff-evidence/alejandro/03-website-draft.png) |

All four app links worked through the [local HTTP fallback](HANDOFF.md#client-handoff-and-final-review). I downloaded all three complete workspace JSON backups and checked their contents using the apps’ backup validators. Backup restoration and Laura’s real-data walkthrough remain pending.

## First-time user feedback

1. **Make the ZIP and browser routes explicit.** During draft review, link the ZIP instructions to the [handoff branch](https://github.com/jaw6027/MGMT-3450-Team-6/tree/oshea/client-handoff-guide). The repository’s default branch did not contain the guide at the time of the walkthrough. Managed Chromium blocked opening the guide as a local file. The documented local server worked, so include that fallback in the quick-start guide itself.
2. **Show when conversation logging becomes available.** In the CRM instructions, say to save the customer, reopen the saved account with **View**, then use **Conversation history → Log conversation**.
3. **Revise the sample inquiry sentence.** Choosing **Sample discussion** generated “I would like to discuss sample discussion.” A clearer draft would say “I’d like to discuss glove samples with you.”
