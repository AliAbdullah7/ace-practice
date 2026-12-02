# Version 5 — 30 questions from Days 7 and 8

Reviewed **December 2, 2026**. **30 questions: 15 Day 7 / 15 Day 8.** The set contains the **11 unchanged selected PDF excerpts** plus **19 original questions based on the actual Days 7–8 discussions** (9 Day 7 / 10 Day 8 additions). The user explicitly requested this expansion after reviewing the 11-question release; discussion-based original questions are now authorized. They are not presented as additional PDF excerpts. The PDF-only selection still has its historical 19-question shortfall; the expanded mixed-source set has **no count shortfall**.

Content version: `ace-v5-2026-12-02-expanded`. Saved-attempt key remains `cloud-fieldnotes-ace-attempt-v1:v5`. **The previous 11-question V5 attempt resets and is not archived**, because the content and ordering changed. Versions 1–4 retain their exact content files, versions, storage keys and saved attempts. Their 117 questions are unchanged.

## Discussion review and original additions

Reviewed actual messages in the chats **Start day 7** and **Start day 8**, including the user's follow-up questions and the explanations. The [selection audit](VERSION_5_SELECTION_AUDIT.json) records the relevant discussion turn for every addition, its concept references and current official references. Private chat identifiers and copied conversation messages do not ship in the website. The site labels new questions **Original practice based on Day 7/8 discussion**, only after confirmation.

The additions target the distinctions raised in conversation: metadata versus stored records; private addresses versus physical transport; data volume versus query count; image admission versus sandbox isolation; per-node resource fit; Secure Boot versus other VM controls; deletion versus stopping; installation method versus operating system; opening a support case versus approving data access; native versus custom Spanner scaling; existing disks versus future auto-delete behavior; informational role stage versus DISABLED; permission support versus role maturity; customer automation versus Google system actions; file-storage suitability versus JSON capability; management APIs versus network connections; future log routing versus history; dataset reads versus query job creation; and project shutdown versus an indefinite pause.

Original scenarios are deliberately reframed around these distinctions rather than copied from the mock. For example, the Pending question supplies explicit node capacities and events; the emulator question uses the opposite installation method; and the Spanner question explicitly prohibits maintaining a custom poller/webhook so that the offered native managed solution has a clear discriminator. This does not retroactively declare the original ambiguous mock choices uniquely correct.

All 19 originals have four options, one best answer, individual explanations and current primary references. Their stems and choices are original prose; they are not attributed to the PDF. Google Cloud documentation was checked for all new concepts. The Cloud SQL/PostgreSQL JSON clarification additionally links the database engine's official JSON documentation. No new images or source assets are required.

## Current fixed mixed order

All 30 questions are interleaved across days and provenance. The old PDF questions also have a different relative order. Ordering is fixed in the content file, with no reshuffle on reload, so a new attempt resumes consistently. The 11 complete PDF records retain their original IDs, question/option wording and option order, keys, pages, explanations and notes; only their position changes.

| Current # | Stable ID | Type / source | Day | Mock concept refs | Focus |
| --- | --- | --- | --- | --- | --- |
| 1 | v5-discussion-06 | Original discussion practice | 7 | 101 | Identify the Shielded VM boot check |
| 2 | v5-04 | PDF 175 | 8 | 124 | Spanner capacity response to CPU pressure |
| 3 | v5-discussion-17 | Original discussion practice | 8 | 114 | New log routing does not backfill history |
| 4 | v5-07 | PDF 181 | 7 | 90, 92 | Change existing and future object classes |
| 5 | v5-discussion-04 | Original discussion practice | 7 | 97 | Image admission versus runtime isolation |
| 6 | v5-discussion-12 | Original discussion practice | 8 | 118 | Informational launch stages versus disabling a role |
| 7 | v5-02 | PDF 162 | 8 | 119 | Synchronize newly arriving local files |
| 8 | v5-discussion-09 | Original discussion practice | 7 | 100 | A support case and an access approval are different actions |
| 9 | v5-09 | PDF 248 | 7 | 102, 104 | Reuse a scoped permission definition across projects |
| 10 | v5-discussion-15 | Original discussion practice | 8 | 119 | Storage suitability versus data-type capability |
| 11 | v5-discussion-03 | Original discussion practice | 7 | 96 | What a custom query quota measures |
| 12 | v5-08 | PDF 184 | 8 | 109 | Bring unmanaged identities under company control |
| 13 | v5-discussion-11 | Original discussion practice | 8 | 121 | Existing disks versus future auto-deletion |
| 14 | v5-01 | PDF 151 | 7 | 87 | Restrict outbound ports |
| 15 | v5-discussion-02 | Original discussion practice | 7 | 93 | Catalog metadata versus stored business records |
| 16 | v5-discussion-18 | Original discussion practice | 8 | 116 | Separate query execution permission from table reading |
| 17 | v5-10 | PDF 292 | 8 | 119 | Managed selective bulk file transfer |
| 18 | v5-discussion-07 | Original discussion practice | 7 | 101 | Limits of VM deletion protection |
| 19 | v5-05 | PDF 169 | 7 | 91 | HA hybrid routing and failover capacity |
| 20 | v5-discussion-13 | Original discussion practice | 8 | 118 | Permission compatibility and role maturity are separate |
| 21 | v5-discussion-08 | Original discussion practice | 7 | 103 | CLI installation method determines component management |
| 22 | v5-06 | PDF 183 | 8 | 122 | Managed Marketplace database versus self-hosting |
| 23 | v5-discussion-16 | Original discussion practice | 8 | 110 | Enabling a management API does not connect application networks |
| 24 | v5-03 | PDF 158 | 7 | 102 | Keep production permissions explicit |
| 25 | v5-discussion-05 | Original discussion practice | 7 | 94 | Per-node fit versus aggregate cluster capacity |
| 26 | v5-discussion-19 | Original discussion practice | 8 | 115 | Project shutdown is a deletion workflow |
| 27 | v5-11 | PDF 253 | 7 | 86, 95 | Alert on administrative configuration changes |
| 28 | v5-discussion-10 | Original discussion practice | 8 | 124 | Use managed Spanner autoscaling when custom code is unwanted |
| 29 | v5-discussion-01 | Original discussion practice | 7 | 91 | Private addresses versus a private transport path |
| 30 | v5-discussion-14 | Original discussion practice | 8 | 117 | Automation using your credentials is still user-driven activity |

## Coverage and verification limits

Reaching 30 questions does not provide complete coverage of all 40 mock tasks. New questions now cover several earlier gaps or explicit clarifications, including boot integrity, deletion-protection limits, catalog metadata, query quota units, image admission, per-node scheduling fit, emulator installation, Access Approval process, role stages/support levels, audit categorization, log-history boundaries, query job IAM, management APIs, project shutdown and managed Spanner scaling.

Remaining gaps include new project/service-budget scenarios, fixed 96-vCPU sizing, exact archive/version lifecycle choices and geographic compliance, Spanner key-hotspot remediation, billing-report viewer grants, minimum service-account lifecycle administration, non-restartable GPU job placement, SAML/AD synchronization mechanics, domain-restricted auditor setup, backup scheduling, private-log viewer grants, named CLI configurations and per-VM monthly egress-cost alerts. Some are already practiced in Versions 1–4 or the completed mock; adjacent material is not claimed as full coverage. The following historical PDF-only review retains the original screening decisions and source-key review. Its practice numbers and coverage gaps refer to the **initial 11-question release**, not the current mixed order.

Automated checks protect every retained PDF record byte-for-byte at the record level, the unchanged older banks, the 19/11 composition, 15/15 distribution, discussion attribution, fixed order, old-V5 attempt rejection and per-question disclosure. Exact-set multi-answer scoring in the earlier versions is unchanged. See [TESTING.md](TESTING.md) for browser and publication evidence.

---

# Historical PDF-only Version 5 selection and review

Reviewed **December 2, 2026**. **11 qualifying questions: 6 Day 7 / 5 Day 8. Target 30; shortfall 19** (9 below the approximate Day 7 target, 10 below Day 8). This is an optional practice bank, not a daily assignment. Relevance and distinct requirements take priority over quantity. No questions were generated or rewritten to fill the remaining slots.

Content: `questions-v5.json`; content version: `ace-v5-2026-12-02`; saved-attempt key: `cloud-fieldnotes-ace-attempt-v1:v5`. Versions 1–4 retain their exact content bytes, content versions and saved-attempt keys. Their 117 questions remain available. The active-set preference key is unchanged. Adding V5 does not reset an older attempt; Restart affects only the selected set.

## Full-source selection process

1. Read the root and repository `AGENTS.md`, existing Version 2–4 selection notes, README, content/testing documentation and `Day-07.md` / `Day-08.md`. The actual scope is mock **86–105** and **106–125**. Day notes establish the ranges; actual mock stems and choices establish the tasks.
2. Located the original `../GCPACE 2.pdf`: **322 questions / 202 physical pages**, SHA-256 `dfb99260f18eb2b841605c448d33001ca1ff7858e3c3bedfc3231f2f22475432`. Indexed the entire PDF using page-aware extraction with rotated watermarks and extraction headers/footers removed. Screened all numbered scenarios, not just nearby question numbers.
3. Compared candidates with all **117** existing questions (40 + 30 + 30 + 17) and mock **1–125**. Excluded all **77** PDF sources already used in V2–4. The remaining first-125 sources repeat the mock and were excluded. A different service name, hardware type, monetary amount, retention duration, team size or option order does not create a new decision.
4. Reviewed complete choices and printed keys for close candidates; kept distinct operations and changed requirements rather than padding with adjacent service questions. Primary day assignments are exclusive for reporting; concept relationships can be partial and do not imply reproducing every original requirement.
5. Checked current official Google Cloud references for every selected key, all option explanations, source limitations and the relevant ambiguous exclusions. Corrected the printed scoring key only where the unchanged choices support it. Maintainer corrections are below; the site reveals them only after that question is confirmed.
6. Visually inspected **all 12 physical source pages** supporting the 11 selected stems, 44 choices and printed keys: **101, 105, 106, 108, 112, 114, 117, 118, 149, 150, 152, 173**. No selected prompt or choice requires an image. Headings alone and later commentary are not part of the excerpt page map.

[Complete selection audit](VERSION_5_SELECTION_AUDIT.json) records all 322 dispositions and a separate nearest-practice/material-difference review for every selected source. Totals: **77 already used, 92 direct mock repeats, 52 near-duplicates, 83 outside-task-scope, 7 invalid/ambiguous, 11 selected**. Categories are exclusive; already-used status takes precedence. This is a conservative editorial task/requirement review, not a claim that an excluded question has no educational value.

## Selected source map — maintainer spoilers

Physical pages are one-based and contain the stem, choices or printed key. Source mappings, review notes, answer labels, option explanations and documentation links are absent from the unanswered/draft interface and appear only after individual confirmation.

| Practice # | PDF # | Physical pages | Day | Mock concept refs | Printed | Verified | Task and material difference |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 151 | 101 | 7 | 87 | A | A | Outbound default-deny with priority exceptions; prior firewall questions open inbound ports or select source tiers. |
| 2 | 162 | 108 | 8 | 119 | C | C | Repeatedly synchronize newly arriving local files; not one-time ETL staging or parallel upload of one large file. |
| 3 | 158 | 105, 106 | 7 | 102 | C | C | Keep an explicit project-scoped permission set from expanding automatically; not merely remove a deletion permission. |
| 4 | 175 | 114 | 8 | 124 | B | C | Regional Spanner CPU headroom and quick capacity remediation; not build predictable automatic scaling or change primary keys. |
| 5 | 169 | 112 | 7 | 91 | C | C | BGP and steady failover capacity for hybrid VPN; not just select VPN, Shared VPC or private API DNS/VIP routing. |
| 6 | 183 | 118 | 8 | 122 | B | B | Managed database with provider support terms versus self-hosted installation; not a second quick packaged-VM installation. |
| 7 | 181 | 117 | 7 | 90, 92 | B | A | Immediately reclassify existing objects and set future defaults; not age-based lifecycle transitions or archive-region selection. |
| 8 | 184 | 118 | 8 | 109 | A | A | Resolve unmanaged-account ownership conflicts before managed provisioning; not choose AD synchronization or SAML SSO. |
| 9 | 248 | 149, 150 | 7 | 102, 104 | D | D | One reusable organization-level role and inherited group grants; not copying independent definitions, choosing Browser, or freezing one production binding. |
| 10 | 292 | 173 | 8 | 119 | D | D | Managed bulk selected-file movement under bandwidth limits; differs from recurring new-file CLI sync and one-file parallel upload. |
| 11 | 253 | 152 | 7 | 86, 95 | A | A | Continuous configuration-change detection built from audit entries; not a retrospective action lookup or alert on an existing CPU metric. |

PDF 248 maps to group-based scoped IAM design and hierarchy application, not to inspecting the hierarchy itself. PDF 184 maps to gaining organizational control of identities, not to the synchronization mechanism. PDF 175 practices the capacity side of the original automatic-scaling problem, not another automation implementation. These limits are intentional and reflected in the gaps below.

## Fidelity and publishing boundary

All selected sources have **four options / one answer**. Source wording, punctuation, option order and count are preserved, with line-wrap whitespace normalized. No options were modernized, added or removed, and answer positions were not rebalanced. The source line split `SL` / `A. What should you do?` in PDF 183 remains `SL A. What should you do?` inside the stem; its four actual choices follow afterward. Original apparent typos such as `86P`, `MongoDB Alias`, `Datastore lo`, `Pub/Sub lope`, `lo your instance`, `on lite bucket`, and `Compute Engine. Cloud Functions` remain unchanged. Their intended meanings are clarified only in the confirmed review.

The printed key is separate from highlighting and handwritten annotations. PDF 175 has handwritten C over the printed B. PDF 292 has handwritten C/highlighting, while its printed key is D. Neither annotation is treated as authority.

All 44 choices have individual explanations. V5 needs no new image. The seven existing assets remain required by earlier sets. The explicit build allowlist contains **11 root website files and 7 required images**, including V5 JSON, and excludes notes, audits, tests, full PDFs, mock HTML, unused questions, temporary renders and unrelated materials. Source text for unselected candidates is not copied into the repository; the audit contains editorial reasons and source numbers only.

Exact-set scoring for the original multi-answer questions in earlier sets is unchanged: all required choices and no others must be selected; there is no partial credit. V5 preserves the single-answer format of its own source excerpts.

## Coverage of all Day 7 and Day 8 tasks

“Gap” means no qualifying new excerpt in this release. It does not mean the subject is absent from the user's existing practice, or that an adjacent-service question would be a valid replacement.

| Mock | Actual task / requirement | V5 coverage or gap |
| --- | --- | --- |
| 86 | Establish creation time of a service account from administrative records | 253 adds continuing audit-event monitoring. No second historical creation-time lookup. |
| 87 | Permit inbound traffic for a tagged VM on the specified protocol/port | 151 changes direction and adds default-deny priority composition. Tag-only/ingress repeats are excluded. |
| 88 | Budget alert scoped to one project/service on a shared billing account | Gap: 156 repeats the same per-project budget decision. |
| 89 | Select a machine with a fixed 96-vCPU production requirement | Gap: no unused distinct fixed-capacity/compatibility choice. Memory-only and fleet autoscaling questions are different or prior practice. |
| 90 | Transition older object versions after 30 days, with monthly access/updates | 181 supplies immediate class migration plus future defaults. Original version-lifecycle decision is already V3 PDF 90. |
| 91 | Private-IP communication between an on-premises site and burst cloud workloads | 169 adds dynamic routing and failover bandwidth requirements. No duplicate VPN selection. |
| 92 | Single-geography archive placement and annually accessed lifecycle destination | 181 covers existing/future class mechanics only. No new locality/annual-access selection; class/lifecycle tasks already exist. |
| 93 | Find a specific column across thousands of datasets/projects with minimal effort | Gap: no suitable unused distinct discovery task. Historical Data Catalog wording is not silently replaced. |
| 94 | Infer likely cause of Pending replica with a homogeneous preemptible pool | Gap: PDF 94 is already V4; investigation is also in V3 PDF 72. |
| 95 | Find when Spanner IAM role grants occurred | 253 adds ongoing administrative-change monitoring. Current IAM policy inspection would not supply historical attribution. |
| 96 | Control high BigQuery query cost through quotas/capacity | Gap: no unused defensible distinct cost-control source. PDF 271 is quota-error diagnosis, not cost control. The mock's merged E option was read as source damage, not copied/repaired into a new question. |
| 97 | Isolate arbitrary tenant code in a shared GKE cluster | Gap: general private/Shielded nodes, reliability and resource-rightsizing questions do not test sandbox isolation. |
| 98 | Fix existing Spanner primary-key access latency/hotspot behavior | Gap: no second distinct schema-hotspot question. Native CPU capacity remediation is related to mock 124, not substituted here. |
| 99 | Give finance billing-report visibility without project permissions | Gap: no new distinct billing-viewer scenario; administrative/linking roles would repeat other old tasks. |
| 100 | Group-based approval of Google support data access | Gap: no suitable unused Access Approval operation. Generic IAM-role questions do not fill it. |
| 101 | Reduce accidental VM deletion in a shared project | Gap: PDF 157 is the same deletion-protection decision. |
| 102 | Group/custom-role design excluding unintended dataset deletion | 158 adds fixed future permission membership; 248 adds one shared definition and ancestor grant. No duplicate dataset-delete role exercise. |
| 103 | Install a local Datastore emulator when CLI was installed from Ubuntu packages | Gap: other CLI configuration questions do not test package-manager/component installation. |
| 104 | Group-based minimum-permission hierarchy viewing | 248 practices related group/ancestor IAM scope only. Browser-versus-role-metadata viewing itself is not repeated. |
| 105 | Use an existing third-party SAML IdP with Cloud Identity | Gap: 179 repeats SAML federation plus the already-practiced directory sync decision. |
| 106 | Minimum service-account lifecycle administrator role | Gap: service-account key expiry/enforcement is not the same role; PDF 256 also lacks a complete current solution. |
| 107 | Cost-efficient quarterly archive access | Gap: PDF 107 is already V2. A renamed archive class question would repeat the decision. |
| 108 | Infrequent, long-running, non-restartable GPU jobs with low idle cost | Gap: PDF 108 is already V4. Static specialist pools also repeat mock 81. |
| 109 | Keep AD authoritative while controlling managed Google identities | 184 adds pre-provisioning unmanaged-account reconciliation. It does not repeat GCDS selection. |
| 110 | Separate production environment with no network routes to development | Gap: PDF 110 already V2, and separate-project organization alone is not this isolation requirement. |
| 111 | Admit a read-only auditor under domain-restricted sharing | Gap: PDF 111 already V4. Broad retrospective sharing cleanup is a different operation. |
| 112 | Automatic boot-disk backups, fast recovery and old-backup cleanup | Gap: 144/287 repeat snapshot schedules with different intervals. Cloning and replicated disks are not substitutes. |
| 113 | Auditor access to Audit/Data Access logs | Gap: PDF 113 already V2; permission and enablement combinations are also prior practice. |
| 114 | Explore combined logs from the existing last 60 days | Gap: new sinks do not backfill missing historical data. SQL log analytics already exists in V4 PDF 283. |
| 115 | Shut down services in an existing project with minimal steps | Gap: no distinct unused project-shutdown source. API enablement and individual-resource deletion do not fill it. |
| 116 | Authorize a source-project service account on destination BigQuery data | Gap: 133/161/289 repeat destination-resource grants already in V2 PDF 130 and mock 36. |
| 117 | Investigate sensitive-data access by an identified former employee | Gap: user-attributed historical audit investigation already in V1; SIEM export or IAM inspection does not establish that event history. |
| 118 | Supported permissions and initial lifecycle stage for a custom role | Gap: no qualifying new support-level/stage question. Role composition/reuse is not this lifecycle-status task. |
| 119 | Stage heterogeneous unstructured files for Dataflow ETL | 162 adds incremental scheduled ingestion; 292 adds managed bulk selection and bandwidth control. Neither invents an ETL stage or repeats one-file parallel upload. |
| 120 | Named CLI configurations for multiple projects | Gap: already V2 PDF 120; 188/204 repeat it. Default zone, cluster and proxy settings are different tasks. |
| 121 | Restore MIG target capacity when new instance creation fails, including disk-name lifecycle | Gap: manual replacement of one existing hung VM (246) does not diagnose failed creation. |
| 122 | Quickly provision independent database development environments with little support effort | 183 adds managed-service/support terms versus self-hosting. Earlier CMS/Jenkins Marketplace installation is not repeated. |
| 123 | CPU threshold sustained for 15 minutes with email notification | Gap: native metric/duration variants 260/301 repeat the alert-policy decision. Selected 253 derives a signal from administrative logs instead. |
| 124 | Automate Spanner capacity with predictable traffic | 175 adds regional CPU headroom and fastest manual response. No new automatic-scaling design is claimed. |
| 125 | Alert on measured monthly egress cost for one VM among other project applications | Gap: billing export dashboards repeat old practice and project-wide budgets do not isolate one server's egress. |

## Closest exclusions and shortfall

The full audit is the reviewable disposition ledger. Particularly close cases:

- **1–125:** excluded as already used or direct mock repeats. The targeted practice does not simply republish completed mock questions.
- **156, 157, 144/287, 179, 188/204, 289:** respectively repeat project budgets, VM deletion protection, snapshot schedules, directory sync/SSO, CLI configurations, and cross-project grants. Rewording or changing resource counts does not add a new decision.
- **196 / 253:** retain one log-derived alert representative. Selected 253 directly connects target administrative audit operations to ongoing change monitoring. Do not include a second custom-log-metric alert under an application-error label.
- **260 / 301:** useful latency/freshness signals, but another existing-metric threshold notification repeats mock 123. No artificial extra coverage is counted.
- **238:** exact two-permission custom-role selection is too close to mock 102's least-privilege composition. Selected 158/248 add future-update and organization-reuse constraints instead.
- **250:** a different database and SIEM label combine already-used log enablement and streaming decisions, rather than a distinct new investigation task.
- **245:** multi-source database/file migration mixes unrelated product decisions; selected 162/292 retain the actual target operation of getting files into Storage.
- **269:** retention and Object Versioning are independent controls. The unchanged choices do not clearly include the full combination needed for five-year protection and retained revisions. Do not silently add versioning or a retention policy.
- **256:** expiry constraints affect newly created keys; they neither retroactively shorten existing keys nor by themselves constrain where all service accounts are created. Google also describes delayed expiry enforcement. The absolute requirements lack a complete offered implementation.
- **271:** current official quota troubleshooting identifies audit logs and INFORMATION_SCHEMA; the source's printed pair is not authoritative. Excluded on task scope: failure diagnosis differs from target query cost controls. It is not used to pad multi-answer coverage.
- **291:** the stem's “subset of the permissions needed” and the offered role-derived completion assume different permission coverage. Conservative exclusion avoids repairing that premise.
- **114/189/214/294/322:** previously reviewed historical backfill, multiple-valid-authentication/runtime, revision-prewarm prerequisite, and option-boundary problems remain reasons to exclude; scope does not make a damaged choice set usable.

The remaining sources test unrelated operations or repeat prior scenarios as specified in the audit. **19 slots remain unfilled** after full-source screening; no nearby-number, shared-service or generated filler was added.

## Verified-key corrections and current limitations — maintainer spoilers

All source wording remains unchanged. Every explanation and limitation below appears only in the confirmed review in the site.

- **PDF 175: printed B → C.** Regional high-priority CPU recommendation is 65%; 45% applies generally per region to dual/multi-region instances. Increasing compute capacity is the recommended starting response. Query rewriting is slower than the offered service configuration action. Workload-specific latency may require lower thresholds; managed autoscaling is also available today.
- **PDF 181: printed B → A.** Existing object classes change through rewrite, while the bucket default controls future uploads without an explicit class. Lifecycle actions are asynchronous. The source's bucket “rewrite” wording is imprecise; explain object versus bucket settings. Modern CLI guidance favors `gcloud storage`; rewrites/minimum-duration charges can affect savings.
- **PDF 169:** retain C with explicit source-typo interpretation: `86P` means BGP. The host address notation is within `10.19.0.0/22`; it is not a reason to configure overlapping subnets. The intended custom address plan is retained without pretending an identical overlapping local/remote range works. Active-passive uses two established tunnels with differing route priorities, not an absent standby tunnel or interruption-free failover.
- **PDF 183:** retain B. `Alias` is the source's typo for Atlas, and `SL A.` is a source line split. Google distinguishes managed Atlas from Community Edition. Verify tier/support terms separately; a Marketplace listing or VM SLA alone does not guarantee database support.
- **PDF 184:** retain A for eligible unmanaged accounts under a verified company domain, with consent. It does not mean arbitrary personal Gmail accounts can be converted into corporate-domain identities.
- **PDF 248:** role definition and binding are separate. Define at the organization and bind the group at the intended common ancestor for inheritance; choose supported permissions. Preserve the old Cloud Functions name while explaining modern permission maintenance.
- **PDF 162:** retain C as the best unchanged recurring-sync workflow. `gsutil` still exists but Google recommends `gcloud storage rsync` for new work. Authentication, scheduling, retries and intentional deletion semantics remain operational prerequisites.
- **PDF 292:** retain printed D, distinct from handwritten C. The managed online choice supports agents, bandwidth limits and file manifests. Cloud-object age filters must not be assumed to apply to local files: select the eligible source files appropriately. Network measurement can instead justify an appliance in a real deployment. Verify copies before removing originals; transferring is not automatic local-space reclamation.
- **PDF 151/158/253:** explain implied egress and priority order; custom-role maintenance and additive grants; administrative versus traffic logs, metric/notification setup and the absence of historical metric backfill.

## Official sources reviewed

All selected questions include the relevant subset in their confirmation-only review. These are official Google sources, not the PDF's printed explanation or a third-party answer site.

| Source review | Official references |
| --- | --- |
| 151 | [Firewall rule direction, priority, state and implied rules](https://docs.cloud.google.com/firewall/docs/firewalls) |
| 158 / 248 | [Choose a role type](https://docs.cloud.google.com/iam/docs/choose-role-type) · [Roles overview and inheritance](https://docs.cloud.google.com/iam/docs/roles-overview) · [Create/manage custom roles](https://docs.cloud.google.com/iam/docs/creating-custom-roles) |
| 162 | [Current rsync command](https://docs.cloud.google.com/sdk/gcloud/reference/storage/rsync) · [gsutil status](https://docs.cloud.google.com/storage/docs/gsutil) |
| 169 | [HA VPN topology and routing](https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/topologies) · [VPN network/routing requirements](https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/choosing-networks-routing) |
| 175 | [Spanner CPU utilization](https://docs.cloud.google.com/spanner/docs/cpu-utilization) · [Compute capacity](https://docs.cloud.google.com/spanner/docs/compute-capacity) · [Managed autoscaler](https://docs.cloud.google.com/spanner/docs/managed-autoscaler) |
| 181 | [Object storage-class changes](https://docs.cloud.google.com/storage/docs/changing-storage-classes) · [Bucket default storage class](https://docs.cloud.google.com/storage/docs/changing-default-storage-class) |
| 183 | [Google Cloud: Atlas versus Community Edition](https://cloud.google.com/blog/topics/partners/mongodb-atlas-or-community-edition-pros-and-cons) · [Atlas and Marketplace partnership](https://cloud.google.com/blog/topics/partners/mongodb-expands-partnership-with-google-cloud) |
| 184 | [Migrate consumer accounts](https://docs.cloud.google.com/architecture/identity/migrating-consumer-accounts) · [Assess existing identities](https://docs.cloud.google.com/architecture/identity/assessing-existing-user-accounts) |
| 253 | [Audit log categories](https://docs.cloud.google.com/logging/docs/audit) · [Log-based metrics](https://docs.cloud.google.com/logging/docs/logs-based-metrics) · [Metric alerts](https://docs.cloud.google.com/logging/docs/logs-based-metrics/charts-and-alerts) |
| 292 | [File-system transfers](https://docs.cloud.google.com/storage-transfer/docs/create-transfers/agent-based/file-system-to-cloud-storage) · [Agent prerequisites](https://docs.cloud.google.com/storage-transfer/docs/on-prem-set-up) · [File manifests](https://docs.cloud.google.com/storage-transfer/docs/manifest) |
| Exclusions 256 / 269 / 271 | [Key expiry semantics](https://docs.cloud.google.com/iam/docs/service-account-creds) · [Object Versioning](https://docs.cloud.google.com/storage/docs/object-versioning) · [Retention](https://docs.cloud.google.com/storage/docs/bucket-lock) · [Quota diagnosis](https://docs.cloud.google.com/bigquery/docs/troubleshoot-quotas) |

Verification and publication evidence is recorded in [TESTING.md](TESTING.md). The existing hosting destination is [ace-practice.onrender.com](https://ace-practice.onrender.com/); successful GitHub Pages deployment alone is not evidence of a Render update.
