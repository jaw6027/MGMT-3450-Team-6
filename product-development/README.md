# Laura's product-development website

A separate app for plant-based work glove material research, prototype versions, and test records. It has its own entry point, pages, browser-storage key (`laura-product-development-v1`), and backup format. It does not read, modify, or merge marketing leads, campaigns, or marketing cloud backups.

## Start and build

From the repository root:

```sh
npm ci --cache /tmp/team6-npm-cache
npm run dev:product
npm run build:product:pages
```

Development uses port 5174. The build creates `dist-product/Laura-Product-Development-Dashboard.html`, a single file with JavaScript, styles, and fonts included. The website version is copied to `docs/product-development/index.html`. With GitHub Pages configured to deploy `main` → `/docs`, it has a separate `/product-development/` address under the existing project site. Public deployment must be verified after GitHub publishes it; preparing these files alone does not establish a live website. `npm run build:websites` refreshes both the marketing and product sites without adding product sections to marketing.

## Laura's workflow

1. Explore the clearly labeled fictional demo, then choose **My project** to start or reopen personal records. Viewing the demo later preserves saved personal work. Demo entries are read-only; saving a new material from demo view adds it to the personal project without copying fictional records.
2. **Add material:** record supplier, composition, batch, thickness in mm, quoted cost and cost unit, source classification/reference, and optional energy/carbon figures with their stated measurement basis. Compare up to three materials. Blank values remain unknown. Mixed cost units or environmental bases produce warnings; there is no automatic “best material” or savings calculation.
3. **Add prototype:** give each version a descriptive name, choose its primary material, record its batch and stage, and assign a next action/date. These actions appear in Decisions & next steps. Overdue dates use America/Los_Angeles calendar dates. Retired versions are retained as records but excluded from the active-prototype count and next-action list.
4. **Record test:** select a material or prototype and classify the evidence as Supplier claim, Internal test, Buyer feedback, or Independent lab report. Record the test category, status, date, method/standard version, conditions, tester/lab, sample size, numeric result and unit, qualitative result, criterion, source reference, and notes.
5. Completed entries require date, method, conditions, tester/lab, whole-number sample size, and at least one result. Independent lab entries also require a report/source ID. Recording an assessed outcome requires an explicit criterion and Complete status. Outcomes are Laura's recorded assessments; the app never infers certification or calculates pass/fail from an arbitrary number. Negative numeric test results (for example temperatures) are supported.
6. Attach an optional PDF, PNG, or JPEG report, at most 1 MB each. Files are stored inside the local project and included in full backups. Download them explicitly from the test table. File signatures/types are checked, but this is not a document authenticity, certification, or full PDF-content validator. Use trusted source documents.
7. Search/filter testing records and use **Export testing CSV** to share the selected records, including context and source references. Attachments appear by filename in CSV; binary reports are included only in complete JSON backups.

## Saving and recovery

Saving uses this browser's local storage. The app writes validated data before updating the visible project and reports failures without pretending a record was saved. It detects conflicting changes in another tab and asks for a reload instead of overwriting them.

Use **Download complete backup** regularly. **Restore backup** validates the file and previews its counts before explicit replacement. It replaces only product-development data. Marketing backup files are rejected. Limits are 500 materials, 500 prototypes, 500 tests, 500 expenses, and 4 MB for the complete project; browser quotas can be lower when other sites/apps share the same origin. Restore accepts backup files up to 12 MB to allow a pretty-printed wrapper, but validates the restored project against its 4 MB limit. Photos and report attachments consume space quickly.

**Sign in & share** includes email-code sign-in, opt-in automatic product cloud copies, review/restore of earlier copies, complete file backups, and a read-only progress report. Live cloud features require the [product-specific setup](../cloud/PRODUCT-SETUP.md) and [SQL](../cloud/product-development.sql); they are not active until Laura's project, email delivery, Auth user, and database policies are configured and verified. Product snapshots and browser sign-in settings are separate from marketing. Switching computers, browsers, downloaded-file paths, or website origins can require restoring a product backup. Clearing browser data can remove work that has not been backed up. There is no automatic cross-device merge or background reminder service.

## Guided planning, photos, stock, and costs

- **Start here:** five derived starter steps lead from a personal project to materials, a prototype, a test plan, and a documented complete result. Demo examples are not marked as Laura's completed work. Download backups regularly; checklist completion is not product certification or proof of a cloud upload.
- **Test plan:** due dates are separate from result/evidence dates. Pending tests are labeled overdue, today, upcoming, or unscheduled using Los Angeles calendar dates, with filters for overdue, next seven days, and unscheduled records. Completed tests stay in the register but leave the pending schedule. Older planned-date fields migrate to due dates only when a due-date property was absent; an explicitly cleared date stays unscheduled.
- **Retests:** Plan retest on a completed test creates a new draft linked to the original. It copies context, not the old numeric result, outcome, report, or result date. Describe the design change/retest reason. Links must point to completed tests, cannot link to themselves or form cycles, and cannot have earlier retesting dates. Retesting can target a new prototype/version. Methods, units, conditions, and targets must be reviewed before drawing improvement conclusions; no automatic percent improvement is calculated.
- **Prototype photos:** add PNG/JPEG images in the prototype editor, up to three at 350 KB each. Each has a caption and optional date; captions can be edited and images removed. The photo notebook displays saved copies. Keep original files separately. Photo data is included in complete local/cloud backups, and only included in share reports when explicitly selected.
- **Material inventory:** enter current quantity, unit, location, and reorder threshold in each material. Unknown quantity remains unknown. A known quantity at or below a recorded threshold is flagged for reorder. Units stay per material; totals across mixed units are not calculated. Quantities are updated manually; prototype/test entries do not automatically deduct stock.
- **Development costs:** enter each actual expense once in USD, with date, category, receipt/source reference, optional notes, and an optional link to a material/prototype/test. Each entry has one category and one target, so summaries count it once. Quoted material prices are not automatically expenses. Export costs separately as CSV; complete backups include every entry.
- **Progress report:** share an HTML snapshot or print it to PDF. It includes source context and retesting history. Private supplier/inventory fields, notes, photos, and expenses are excluded by default and require an explicit checkbox. Review custom names and source references before sharing. Full JSON backups remain private recovery files.

## Evidence boundaries

All initial suppliers, material properties, prices, prototypes, and results are simulated. No real material-supplier environmental figures or certification logos are reused. Evidence classifications are entered by Laura, not independently verified. Comparisons preserve units and source context; test results with different methods, conditions, units, or sample sizes are not combined. Material properties and buyer feedback do not establish finished-glove PPE safety or regulatory compliance.

## Validation

```sh
npm test
# With a static server serving the repository, e.g. Python HTTP server on 4190:
PRODUCT_TEST_URL=http://127.0.0.1:4190/docs/product-development/ npm run test:product:browser
```

The browser suites also cover planning, retests, photos, inventory, expenses, report privacy, email-code sign-in, a separate owner-bound cloud collection, automatic backup, failed-upload retry, cloud restore, and sign-out using intercepted service responses. No live sign-in email is sent during tests. Live provider policies, hosting, email delivery, and actual cloud persistence still require verification after setup. Chromium defaults to `/usr/bin/chromium`, configurable via `CHROMIUM_PATH`.

## A calmer everyday view

The home page focuses on next actions and upcoming tests, material comparison, and testing progress. Getting started, project totals, detailed comparisons, test records, and retesting history expand on request. More tools holds prototypes, photos, inventory, and expenses. Save/restore and Sign in & share remain accessible. Help explains saving and evidence. These layout changes preserve existing records and backup compatibility.

## Material combinations and experiments

Use Add material for the original/as-supplied cactus material. Use Add combination for each modified sample, select its baseline, and record what changed, PVC amount/coating with units, backing/layers, preparation/bonding, and its batch ID. The new combination does not copy test results or assume that the original contains no plastic. Blank composition fields mean unknown; enter confirmed absence explicitly.

Select up to three samples and open Material details to compare configurations and all directly linked material tests. Each trial keeps its method, conditions, evidence, date, sample size, result/unit, and criterion. Prototype test results remain in Test records & evidence. Record tests against each exact sample; repeated trials remain separate. No best-material ranking or causal improvement is inferred. Configuration fields are retained in personal storage, full backups, optional cloud snapshots, and progress reports. Existing product backups remain compatible.
# Laura’s sample notebook

The Sample notebook is a short path into the existing material and test records.
Choose **My project** for an empty personal workspace, then **Add a sample**.
Unknown PVC amounts, backing details, and results can stay blank.

- **Add changed version** creates a new material linked to the chosen baseline.
  Describe the actual change; the original sample and results remain intact.
- **Record a test** opens the test editor with that material selected. It starts
  as planned and leaves results blank. Completed results need the existing test
  context fields.
- **Compare with baseline** selects the changed sample and its baseline, opens
  Material details, and shows their recorded properties and material tests.
  It does not rank samples or assume differently performed tests are comparable.
- Search matches sample names, batches, composition, PVC, backing, and changes.

Demo cards remain fictional and cannot be edited from the notebook. Personal
records use the existing browser storage, full backups, and optional configured
cloud tools. The notebook introduces no separate data store or automatic upload.

Run `node tests/sample-notebook-browser.js` against the built Pages preview, or
run `npm run test:product:browser` for the complete product browser suite. Set
`CHROMIUM_PATH` to the installed browser executable when needed.


The sample notebook is the default home view. Compare, test records, schedules, and extra tools start closed; navigation and sample result buttons reveal the appropriate section. Each sample keeps test progress and its primary actions visible, with configuration and editing under Sample details & changes. The detailed guide remains under Help. This changes presentation only; saved project data and backup formats are unchanged.

## Graphical material performance comparisons

Open **Compare materials & results**, select up to three existing samples, and open **Material details**. The original configuration cards and experiment table remain available. **Recorded performance charts** uses the same selections; choose a performance category and optionally a recorded acceptance criterion. Record custom criteria in the existing test editor. Use separate sample records for cactus material, PVC changes, and backing changes, linked to their baseline as before.

Charts show individual completed numerical material trials, including signed and zero values. Each chart retains the unit, method/version, conditions, sample size, evidence type, and acceptance criterion. Differences in any of these fields create separate charts; there is no automatic unit conversion, averaging, ranking, or inferred improvement. Each chart starts at zero and labels its own scale. A longer bar does not necessarily mean better performance. Missing, pending, and qualitative-only results are explicitly identified and never plotted as zero. Prototype tests remain in the existing test register. Saving an edited test refreshes the charts automatically.

## Testing requirements and readiness

Choose **My project**, create a prototype version using the existing notebook, then open **Testing requirements & readiness** beneath **Next steps & upcoming tests**. Add a requirement name, acceptance criterion, optional deadline, supporting evidence reference, and notes. Link any number of existing tests targeting that exact prototype version or its primary material. Unscheduled requirements can be saved before tests exist. Create tests with the existing **Record test** workflow, then edit the requirement to link them. Check **Require independent laboratory report evidence** when that is the evidence Laura needs. This is a request for evidence, not proof of laboratory accreditation or regulatory approval.

Filter by prototype version to see a progress bar, status counts, and outstanding requirements. Edit or delete requirements without deleting linked tests or prototype history.

- **Unscheduled:** no linked tests, or no deadline on planned work and no test in progress.
- **Pending:** linked work remains and is scheduled or in progress.
- **Overdue:** unfinished work has a requirement/test deadline before today's Los Angeles calendar date. An unlinked overdue requirement is also flagged.
- **Missing documentation:** all linked tests are complete, but the acceptance criterion or supporting evidence is missing. Every completed test needs an attachment or source reference, or the requirement needs an additional supporting reference. When independent evidence is requested, every linked test must be classified Independent lab report and have its own report/source ID.
- **Completed:** all linked tests and the requested documentation are recorded. This describes development work, not a passing outcome. Failed recorded outcomes still display a review warning. Completion never establishes glove safety, independent verification, compliance, or certification.

Existing schedules, retest links, results, and prototype actions stay intact. Evidence classifications and references are entered by Laura; the application does not authenticate them. Tests linked to a requirement must remain associated with its prototype or primary material; review those links before changing a prototype's primary material.

## Manufacturing cost and profitability scenarios

Open **Manufacturing scenarios** beneath the requirements tracker. **Add scenario** creates an empty private USD projection; no demonstration forecasts are inserted. Associate it with an existing material combination, prototype version, or the whole project. Save multiple scenarios, edit or delete them, and select up to three for a side-by-side comparison. Results also update as inputs are edited before saving.

Enter these cost bases separately:

- **Per pair:** base material, additional PVC, additional backing, labor, packaging, and variable overhead. Convert sheet or other material quotes into a per-pair assumption yourself. If a purchased composite already includes PVC/backing, put its full per-pair cost in base material and enter zero for those additions.
- **Once per batch:** other batch costs and allocated fixed costs. Allocate the relevant fixed amount once; exclude all amounts already entered elsewhere.
- **Commercial assumptions:** selling price per pair, production quantity, and expected sales quantity. Sales cannot exceed production for the batch. Keep cost sources, allocation assumptions, and notes with each scenario.

Blank inputs remain unknown; enter `0` only when zero is intended. USD inputs accept cents, up to $10,000,000 per field. Quantities accept whole pairs from zero to 1,000,000. Negative input costs/prices are rejected, but negative contribution and profit are displayed. Calculations use integer cents; dependent results remain unknown until their inputs are present.

| Measure | Calculation |
| --- | --- |
| Variable manufacturing cost per pair | Sum of the six per-pair costs |
| Total batch cost | Variable cost × production pairs + other batch costs + allocated fixed costs |
| Estimated revenue | Selling price × expected sales pairs |
| Contribution per pair | Selling price − variable cost per pair |
| Estimated batch profit | Revenue − total batch cost |
| Profit margin | Profit ÷ revenue × 100; undefined at zero revenue |
| Break-even sales for this batch | Ceiling(total batch cost ÷ selling price); unavailable if the required sales exceed production or a zero price cannot recover positive costs |
| Cost-volume break-even | Ceiling((fixed + other batch costs) ÷ contribution per pair), assuming equal production and sales; unavailable with zero/negative contribution |

Batch profit charges the entire cost of all produced pairs, including unsold inventory, with no inventory credit or salvage proceeds. The two break-even measures therefore answer different questions. A zero-cost batch can recover its costs at zero sales. No taxes, financing costs, demand forecast, environmental benefit, or business outcome is invented. Enter relevant costs explicitly and review assumptions before relying on a projection.

Each saved scenario has a graphical batch-cost breakdown and numerical results. **Export scenarios CSV** exports all saved scenarios, their assumptions, and derived figures, independent of the comparison selection. Numeric values remain spreadsheet numbers, and free-text fields are protected against spreadsheet formulas. This is a private export: review it before sharing.

## Saving, compatibility, and validation for the enhancements

Requirements and scenarios use the existing product project, local-storage key, full JSON backup/restore, and optional configured product cloud snapshots. Existing version-1 backups load with empty new collections. Restore previews include their counts and still replace only the product project. Browser data clearing can remove local work; download a complete backup regularly. Opening a new backup in an older app version can discard fields that older code does not understand, so use the updated site when restoring enhanced backups.

New requirements and projected scenarios are excluded from the existing shareable progress report, including its optional private-details section. Use complete private backups for recovery and the separate scenario CSV for financial analysis. Nothing is copied to the public venture website or uploaded unless the existing product cloud backup is configured and used. Existing storage limits, cross-tab conflict checks, failed-write protection, and demo/personal isolation continue to apply. Scenarios never alter actual development expenses or marketing spending.

`npm test` includes chart grouping, requirement states/links, manufacturing arithmetic and edge cases, migration, snapshot round-trips, CSV protection, and report privacy. `npm run test:product:browser` now also runs `tests/product-enhancements-browser.js` for reactive charts, requirement management, scenario calculations and comparisons, export, persistence, failure handling, escaped text, mobile layout, and backup restoration. Fixtures are fictional and illustrative. Run the four existing website suites against the committed Pages preview:

```sh
npm run build:websites
python -m http.server 4190 --bind 127.0.0.1
# In a second terminal:
TEST_URL=http://127.0.0.1:4190/docs/ npm run test:browser
PRODUCT_TEST_URL=http://127.0.0.1:4190/docs/product-development/ npm run test:product:browser
CRM_TEST_URL=http://127.0.0.1:4190/docs/customer-relationships/ npm run test:crm:browser
VENTURE_TEST_URL=http://127.0.0.1:4190/docs/venture/ npm run test:venture:browser
```
