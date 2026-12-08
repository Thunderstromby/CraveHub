# CraveHub — Coding-agent prompts

Use each prompt separately in VS Code agent. Start T00, T01, T04, T02; then follow dependency table, not numeric order blindly. Work packages spanning several pages/resources must be split into one objective per session. No execution performed here.

## T00 — Setup directories and Git
```text
ROLE: Senior Full-stack Engineer for CraveHub.
READ FIRST: AGENTS.md; docs/ARCHITECTURE_STATUS.md; docs/implementation-plan.md; docs/srs.md; docs/business-rules.md; docs/database.md; docs/api-spec.md; docs/design-system.md; docs/design.md; docs/qa.md.
OBJECTIVE: Setup directories and Git.
IN SCOPE: AGENTS.md, backend/, frontend/, .gitignore. Dependency gate: —.
OUT OF SCOPE: unrelated modules, visual redesign, cloud or framework changes.
CONSTRAINTS: localhost only; COD only; locked Django/SQLite stack; approved reference; server owns rules; no paid dependencies or secret commits.
STEPS: 1. Inspect existing files and dependency evidence; stop if missing. 2. Select one coherent task slice and state touched files. 3. Implement using relevant FR/BR/API contracts. 4. Run targeted tests and regression; inspect errors. 5. Update traceability only with evidence.
OUTPUT: Working task slice, tests, diff summary and evidence in docs/qa.md or task log.
ACCEPTANCE CRITERIA: Clean root; no secrets; private repo only if authorized.
EVIDENCE: command, actual result, regression, changed files and why, explicit UNPROVEN list.
STOP IF: requirement unresolved, architecture boundary conflict, secret required, dependency missing or command fails twice. Do not improvise.
THEN: git status; check diff/secret exclusions; commit "chore: initialize project"; push only if authorized configured remote. Report hash and push result.
```

## T01 — Pin dependencies and configuration
```text
ROLE: Senior Full-stack Engineer for CraveHub.
READ FIRST: AGENTS.md; docs/ARCHITECTURE_STATUS.md; docs/implementation-plan.md; docs/srs.md; docs/business-rules.md; docs/database.md; docs/api-spec.md; docs/design-system.md; docs/design.md; docs/qa.md.
OBJECTIVE: Pin dependencies and configuration.
IN SCOPE: backend/requirements.txt, frontend/package.json, lockfiles. Dependency gate: T00.
OUT OF SCOPE: unrelated modules, visual redesign, cloud or framework changes.
CONSTRAINTS: localhost only; COD only; locked Django/SQLite stack; approved reference; server owns rules; no paid dependencies or secret commits.
STEPS: 1. Inspect existing files and dependency evidence; stop if missing. 2. Select one coherent task slice and state touched files. 3. Implement using relevant FR/BR/API contracts. 4. Run targeted tests and regression; inspect errors. 5. Update traceability only with evidence.
OUTPUT: Working task slice, tests, diff summary and evidence in docs/qa.md or task log.
ACCEPTANCE CRITERIA: Clean install, Django check and Vite build.
EVIDENCE: command, actual result, regression, changed files and why, explicit UNPROVEN list.
STOP IF: requirement unresolved, architecture boundary conflict, secret required, dependency missing or command fails twice. Do not improvise.
THEN: git status; check diff/secret exclusions; commit "chore: pin local stack"; push only if authorized configured remote. Report hash and push result.
```

## T02 — Catalog vertical slice
```text
ROLE: Senior Full-stack Engineer for CraveHub.
READ FIRST: AGENTS.md; docs/ARCHITECTURE_STATUS.md; docs/implementation-plan.md; docs/srs.md; docs/business-rules.md; docs/database.md; docs/api-spec.md; docs/design-system.md; docs/design.md; docs/qa.md.
OBJECTIVE: Catalog vertical slice.
IN SCOPE: catalog models/views/templates, migrations. Dependency gate: T01,T04.
OUT OF SCOPE: unrelated modules, visual redesign, cloud or framework changes.
CONSTRAINTS: localhost only; COD only; locked Django/SQLite stack; approved reference; server owns rules; no paid dependencies or secret commits.
STEPS: 1. Inspect existing files and dependency evidence; stop if missing. 2. Select one coherent task slice and state touched files. 3. Implement using relevant FR/BR/API contracts. 4. Run targeted tests and regression; inspect errors. 5. Update traceability only with evidence.
OUTPUT: Working task slice, tests, diff summary and evidence in docs/qa.md or task log.
ACCEPTANCE CRITERIA: AC-01; seed one restaurant and verify UI→DB.
EVIDENCE: command, actual result, regression, changed files and why, explicit UNPROVEN list.
STOP IF: requirement unresolved, architecture boundary conflict, secret required, dependency missing or command fails twice. Do not improvise.
THEN: git status; check diff/secret exclusions; commit "feat: build catalog slice"; push only if authorized configured remote. Report hash and push result.
```

## T03 — Search and filters
```text
ROLE: Senior Full-stack Engineer for CraveHub.
READ FIRST: AGENTS.md; docs/ARCHITECTURE_STATUS.md; docs/implementation-plan.md; docs/srs.md; docs/business-rules.md; docs/database.md; docs/api-spec.md; docs/design-system.md; docs/design.md; docs/qa.md.
OBJECTIVE: Search and filters.
IN SCOPE: catalog queries, explore JS/templates. Dependency gate: T02.
OUT OF SCOPE: unrelated modules, visual redesign, cloud or framework changes.
CONSTRAINTS: localhost only; COD only; locked Django/SQLite stack; approved reference; server owns rules; no paid dependencies or secret commits.
STEPS: 1. Inspect existing files and dependency evidence; stop if missing. 2. Select one coherent task slice and state touched files. 3. Implement using relevant FR/BR/API contracts. 4. Run targeted tests and regression; inspect errors. 5. Update traceability only with evidence.
OUTPUT: Working task slice, tests, diff summary and evidence in docs/qa.md or task log.
ACCEPTANCE CRITERIA: AC-02.
EVIDENCE: command, actual result, regression, changed files and why, explicit UNPROVEN list.
STOP IF: requirement unresolved, architecture boundary conflict, secret required, dependency missing or command fails twice. Do not improvise.
THEN: git status; check diff/secret exclusions; commit "feat: add catalog search"; push only if authorized configured remote. Report hash and push result.
```

## T04 — Auth and security
```text
ROLE: Senior Full-stack Engineer for CraveHub.
READ FIRST: AGENTS.md; docs/ARCHITECTURE_STATUS.md; docs/implementation-plan.md; docs/srs.md; docs/business-rules.md; docs/database.md; docs/api-spec.md; docs/design-system.md; docs/design.md; docs/qa.md.
OBJECTIVE: Auth and security.
IN SCOPE: accounts, middleware, auth templates. Dependency gate: T01.
OUT OF SCOPE: unrelated modules, visual redesign, cloud or framework changes.
CONSTRAINTS: localhost only; COD only; locked Django/SQLite stack; approved reference; server owns rules; no paid dependencies or secret commits.
STEPS: 1. Inspect existing files and dependency evidence; stop if missing. 2. Select one coherent task slice and state touched files. 3. Implement using relevant FR/BR/API contracts. 4. Run targeted tests and regression; inspect errors. 5. Update traceability only with evidence.
OUTPUT: Working task slice, tests, diff summary and evidence in docs/qa.md or task log.
ACCEPTANCE CRITERIA: AC-03; custom user migration before catalog FK migrations.
EVIDENCE: command, actual result, regression, changed files and why, explicit UNPROVEN list.
STOP IF: requirement unresolved, architecture boundary conflict, secret required, dependency missing or command fails twice. Do not improvise.
THEN: git status; check diff/secret exclusions; commit "feat: implement session auth"; push only if authorized configured remote. Report hash and push result.
```

## T05 — Address management
```text
ROLE: Senior Full-stack Engineer for CraveHub.
READ FIRST: AGENTS.md; docs/ARCHITECTURE_STATUS.md; docs/implementation-plan.md; docs/srs.md; docs/business-rules.md; docs/database.md; docs/api-spec.md; docs/design-system.md; docs/design.md; docs/qa.md.
OBJECTIVE: Address management.
IN SCOPE: accounts addresses. Dependency gate: T04.
OUT OF SCOPE: unrelated modules, visual redesign, cloud or framework changes.
CONSTRAINTS: localhost only; COD only; locked Django/SQLite stack; approved reference; server owns rules; no paid dependencies or secret commits.
STEPS: 1. Inspect existing files and dependency evidence; stop if missing. 2. Select one coherent task slice and state touched files. 3. Implement using relevant FR/BR/API contracts. 4. Run targeted tests and regression; inspect errors. 5. Update traceability only with evidence.
OUTPUT: Working task slice, tests, diff summary and evidence in docs/qa.md or task log.
ACCEPTANCE CRITERIA: AC-04.
EVIDENCE: command, actual result, regression, changed files and why, explicit UNPROVEN list.
STOP IF: requirement unresolved, architecture boundary conflict, secret required, dependency missing or command fails twice. Do not improvise.
THEN: git status; check diff/secret exclusions; commit "feat: manage addresses"; push only if authorized configured remote. Report hash and push result.
```

## T06 — Food customization and pricing
```text
ROLE: Senior Full-stack Engineer for CraveHub.
READ FIRST: AGENTS.md; docs/ARCHITECTURE_STATUS.md; docs/implementation-plan.md; docs/srs.md; docs/business-rules.md; docs/database.md; docs/api-spec.md; docs/design-system.md; docs/design.md; docs/qa.md.
OBJECTIVE: Food customization and pricing.
IN SCOPE: catalog options, pricing, modal. Dependency gate: T02.
OUT OF SCOPE: unrelated modules, visual redesign, cloud or framework changes.
CONSTRAINTS: localhost only; COD only; locked Django/SQLite stack; approved reference; server owns rules; no paid dependencies or secret commits.
STEPS: 1. Inspect existing files and dependency evidence; stop if missing. 2. Select one coherent task slice and state touched files. 3. Implement using relevant FR/BR/API contracts. 4. Run targeted tests and regression; inspect errors. 5. Update traceability only with evidence.
OUTPUT: Working task slice, tests, diff summary and evidence in docs/qa.md or task log.
ACCEPTANCE CRITERIA: AC-05; money unit tests.
EVIDENCE: command, actual result, regression, changed files and why, explicit UNPROVEN list.
STOP IF: requirement unresolved, architecture boundary conflict, secret required, dependency missing or command fails twice. Do not improvise.
THEN: git status; check diff/secret exclusions; commit "feat: customize food"; push only if authorized configured remote. Report hash and push result.
```

## T07 — Guest/customer cart
```text
ROLE: Senior Full-stack Engineer for CraveHub.
READ FIRST: AGENTS.md; docs/ARCHITECTURE_STATUS.md; docs/implementation-plan.md; docs/srs.md; docs/business-rules.md; docs/database.md; docs/api-spec.md; docs/design-system.md; docs/design.md; docs/qa.md.
OBJECTIVE: Guest/customer cart.
IN SCOPE: cart service, drawer, page. Dependency gate: T04,T06.
OUT OF SCOPE: unrelated modules, visual redesign, cloud or framework changes.
CONSTRAINTS: localhost only; COD only; locked Django/SQLite stack; approved reference; server owns rules; no paid dependencies or secret commits.
STEPS: 1. Inspect existing files and dependency evidence; stop if missing. 2. Select one coherent task slice and state touched files. 3. Implement using relevant FR/BR/API contracts. 4. Run targeted tests and regression; inspect errors. 5. Update traceability only with evidence.
OUTPUT: Working task slice, tests, diff summary and evidence in docs/qa.md or task log.
ACCEPTANCE CRITERIA: AC-06; session merge.
EVIDENCE: command, actual result, regression, changed files and why, explicit UNPROVEN list.
STOP IF: requirement unresolved, architecture boundary conflict, secret required, dependency missing or command fails twice. Do not improvise.
THEN: git status; check diff/secret exclusions; commit "feat: implement cart"; push only if authorized configured remote. Report hash and push result.
```

## T08 — Promotions and coupons
```text
ROLE: Senior Full-stack Engineer for CraveHub.
READ FIRST: AGENTS.md; docs/ARCHITECTURE_STATUS.md; docs/implementation-plan.md; docs/srs.md; docs/business-rules.md; docs/database.md; docs/api-spec.md; docs/design-system.md; docs/design.md; docs/qa.md.
OBJECTIVE: Promotions and coupons.
IN SCOPE: promotions, pricing. Dependency gate: T06,T07.
OUT OF SCOPE: unrelated modules, visual redesign, cloud or framework changes.
CONSTRAINTS: localhost only; COD only; locked Django/SQLite stack; approved reference; server owns rules; no paid dependencies or secret commits.
STEPS: 1. Inspect existing files and dependency evidence; stop if missing. 2. Select one coherent task slice and state touched files. 3. Implement using relevant FR/BR/API contracts. 4. Run targeted tests and regression; inspect errors. 5. Update traceability only with evidence.
OUTPUT: Working task slice, tests, diff summary and evidence in docs/qa.md or task log.
ACCEPTANCE CRITERIA: AC-07; BR-03–05 tests.
EVIDENCE: command, actual result, regression, changed files and why, explicit UNPROVEN list.
STOP IF: requirement unresolved, architecture boundary conflict, secret required, dependency missing or command fails twice. Do not improvise.
THEN: git status; check diff/secret exclusions; commit "feat: apply promotions"; push only if authorized configured remote. Report hash and push result.
```

## T09 — Checkout atomic order
```text
ROLE: Senior Full-stack Engineer for CraveHub.
READ FIRST: AGENTS.md; docs/ARCHITECTURE_STATUS.md; docs/implementation-plan.md; docs/srs.md; docs/business-rules.md; docs/database.md; docs/api-spec.md; docs/design-system.md; docs/design.md; docs/qa.md.
OBJECTIVE: Checkout atomic order.
IN SCOPE: orders, checkout, status events. Dependency gate: T05,T07,T08.
OUT OF SCOPE: unrelated modules, visual redesign, cloud or framework changes.
CONSTRAINTS: localhost only; COD only; locked Django/SQLite stack; approved reference; server owns rules; no paid dependencies or secret commits.
STEPS: 1. Inspect existing files and dependency evidence; stop if missing. 2. Select one coherent task slice and state touched files. 3. Implement using relevant FR/BR/API contracts. 4. Run targeted tests and regression; inspect errors. 5. Update traceability only with evidence.
OUTPUT: Working task slice, tests, diff summary and evidence in docs/qa.md or task log.
ACCEPTANCE CRITERIA: AC-08; duplicate/rollback tests.
EVIDENCE: command, actual result, regression, changed files and why, explicit UNPROVEN list.
STOP IF: requirement unresolved, architecture boundary conflict, secret required, dependency missing or command fails twice. Do not improvise.
THEN: git status; check diff/secret exclusions; commit "feat: place COD orders"; push only if authorized configured remote. Report hash and push result.
```

## T10 — Status and cancellation
```text
ROLE: Senior Full-stack Engineer for CraveHub.
READ FIRST: AGENTS.md; docs/ARCHITECTURE_STATUS.md; docs/implementation-plan.md; docs/srs.md; docs/business-rules.md; docs/database.md; docs/api-spec.md; docs/design-system.md; docs/design.md; docs/qa.md.
OBJECTIVE: Status and cancellation.
IN SCOPE: orders state machine, tracking. Dependency gate: T09.
OUT OF SCOPE: unrelated modules, visual redesign, cloud or framework changes.
CONSTRAINTS: localhost only; COD only; locked Django/SQLite stack; approved reference; server owns rules; no paid dependencies or secret commits.
STEPS: 1. Inspect existing files and dependency evidence; stop if missing. 2. Select one coherent task slice and state touched files. 3. Implement using relevant FR/BR/API contracts. 4. Run targeted tests and regression; inspect errors. 5. Update traceability only with evidence.
OUTPUT: Working task slice, tests, diff summary and evidence in docs/qa.md or task log.
ACCEPTANCE CRITERIA: AC-09.
EVIDENCE: command, actual result, regression, changed files and why, explicit UNPROVEN list.
STOP IF: requirement unresolved, architecture boundary conflict, secret required, dependency missing or command fails twice. Do not improvise.
THEN: git status; check diff/secret exclusions; commit "feat: track and cancel orders"; push only if authorized configured remote. Report hash and push result.
```

## T11 — History/reorder
```text
ROLE: Senior Full-stack Engineer for CraveHub.
READ FIRST: AGENTS.md; docs/ARCHITECTURE_STATUS.md; docs/implementation-plan.md; docs/srs.md; docs/business-rules.md; docs/database.md; docs/api-spec.md; docs/design-system.md; docs/design.md; docs/qa.md.
OBJECTIVE: History/reorder.
IN SCOPE: orders history, cart. Dependency gate: T10.
OUT OF SCOPE: unrelated modules, visual redesign, cloud or framework changes.
CONSTRAINTS: localhost only; COD only; locked Django/SQLite stack; approved reference; server owns rules; no paid dependencies or secret commits.
STEPS: 1. Inspect existing files and dependency evidence; stop if missing. 2. Select one coherent task slice and state touched files. 3. Implement using relevant FR/BR/API contracts. 4. Run targeted tests and regression; inspect errors. 5. Update traceability only with evidence.
OUTPUT: Working task slice, tests, diff summary and evidence in docs/qa.md or task log.
ACCEPTANCE CRITERIA: AC-10.
EVIDENCE: command, actual result, regression, changed files and why, explicit UNPROVEN list.
STOP IF: requirement unresolved, architecture boundary conflict, secret required, dependency missing or command fails twice. Do not improvise.
THEN: git status; check diff/secret exclusions; commit "feat: reorder delivered orders"; push only if authorized configured remote. Report hash and push result.
```

## T12 — COD payment management
```text
ROLE: Senior Full-stack Engineer for CraveHub.
READ FIRST: AGENTS.md; docs/ARCHITECTURE_STATUS.md; docs/implementation-plan.md; docs/srs.md; docs/business-rules.md; docs/database.md; docs/api-spec.md; docs/design-system.md; docs/design.md; docs/qa.md.
OBJECTIVE: COD payment management.
IN SCOPE: payments, admin orders. Dependency gate: T10.
OUT OF SCOPE: unrelated modules, visual redesign, cloud or framework changes.
CONSTRAINTS: localhost only; COD only; locked Django/SQLite stack; approved reference; server owns rules; no paid dependencies or secret commits.
STEPS: 1. Inspect existing files and dependency evidence; stop if missing. 2. Select one coherent task slice and state touched files. 3. Implement using relevant FR/BR/API contracts. 4. Run targeted tests and regression; inspect errors. 5. Update traceability only with evidence.
OUTPUT: Working task slice, tests, diff summary and evidence in docs/qa.md or task log.
ACCEPTANCE CRITERIA: AC-11.
EVIDENCE: command, actual result, regression, changed files and why, explicit UNPROVEN list.
STOP IF: requirement unresolved, architecture boundary conflict, secret required, dependency missing or command fails twice. Do not improvise.
THEN: git status; check diff/secret exclusions; commit "feat: manage COD payments"; push only if authorized configured remote. Report hash and push result.
```

## T13 — Restaurant ratings
```text
ROLE: Senior Full-stack Engineer for CraveHub.
READ FIRST: AGENTS.md; docs/ARCHITECTURE_STATUS.md; docs/implementation-plan.md; docs/srs.md; docs/business-rules.md; docs/database.md; docs/api-spec.md; docs/design-system.md; docs/design.md; docs/qa.md.
OBJECTIVE: Restaurant ratings.
IN SCOPE: ratings, catalog. Dependency gate: T10.
OUT OF SCOPE: unrelated modules, visual redesign, cloud or framework changes.
CONSTRAINTS: localhost only; COD only; locked Django/SQLite stack; approved reference; server owns rules; no paid dependencies or secret commits.
STEPS: 1. Inspect existing files and dependency evidence; stop if missing. 2. Select one coherent task slice and state touched files. 3. Implement using relevant FR/BR/API contracts. 4. Run targeted tests and regression; inspect errors. 5. Update traceability only with evidence.
OUTPUT: Working task slice, tests, diff summary and evidence in docs/qa.md or task log.
ACCEPTANCE CRITERIA: AC-12.
EVIDENCE: command, actual result, regression, changed files and why, explicit UNPROVEN list.
STOP IF: requirement unresolved, architecture boundary conflict, secret required, dependency missing or command fails twice. Do not improvise.
THEN: git status; check diff/secret exclusions; commit "feat: rate restaurants"; push only if authorized configured remote. Report hash and push result.
```

## T14 — Notifications
```text
ROLE: Senior Full-stack Engineer for CraveHub.
READ FIRST: AGENTS.md; docs/ARCHITECTURE_STATUS.md; docs/implementation-plan.md; docs/srs.md; docs/business-rules.md; docs/database.md; docs/api-spec.md; docs/design-system.md; docs/design.md; docs/qa.md.
OBJECTIVE: Notifications.
IN SCOPE: notifications, JS polling. Dependency gate: T09,T10.
OUT OF SCOPE: unrelated modules, visual redesign, cloud or framework changes.
CONSTRAINTS: localhost only; COD only; locked Django/SQLite stack; approved reference; server owns rules; no paid dependencies or secret commits.
STEPS: 1. Inspect existing files and dependency evidence; stop if missing. 2. Select one coherent task slice and state touched files. 3. Implement using relevant FR/BR/API contracts. 4. Run targeted tests and regression; inspect errors. 5. Update traceability only with evidence.
OUTPUT: Working task slice, tests, diff summary and evidence in docs/qa.md or task log.
ACCEPTANCE CRITERIA: AC-13.
EVIDENCE: command, actual result, regression, changed files and why, explicit UNPROVEN list.
STOP IF: requirement unresolved, architecture boundary conflict, secret required, dependency missing or command fails twice. Do not improvise.
THEN: git status; check diff/secret exclusions; commit "feat: add notifications"; push only if authorized configured remote. Report hash and push result.
```

## T15 — Admin catalog forms
```text
ROLE: Senior Full-stack Engineer for CraveHub.
READ FIRST: AGENTS.md; docs/ARCHITECTURE_STATUS.md; docs/implementation-plan.md; docs/srs.md; docs/business-rules.md; docs/database.md; docs/api-spec.md; docs/design-system.md; docs/design.md; docs/qa.md.
OBJECTIVE: Admin catalog forms.
IN SCOPE: manage templates, catalog services. Dependency gate: T02,T04,T06,T08.
OUT OF SCOPE: unrelated modules, visual redesign, cloud or framework changes.
CONSTRAINTS: localhost only; COD only; locked Django/SQLite stack; approved reference; server owns rules; no paid dependencies or secret commits.
STEPS: 1. Inspect existing files and dependency evidence; stop if missing. 2. Select one coherent task slice and state touched files. 3. Implement using relevant FR/BR/API contracts. 4. Run targeted tests and regression; inspect errors. 5. Update traceability only with evidence.
OUTPUT: Working task slice, tests, diff summary and evidence in docs/qa.md or task log.
ACCEPTANCE CRITERIA: AC-14; split one resource per session.
EVIDENCE: command, actual result, regression, changed files and why, explicit UNPROVEN list.
STOP IF: requirement unresolved, architecture boundary conflict, secret required, dependency missing or command fails twice. Do not improvise.
THEN: git status; check diff/secret exclusions; commit "feat: manage restaurant catalog"; push only if authorized configured remote. Report hash and push result.
```

## T16 — Admin customer/order operations
```text
ROLE: Senior Full-stack Engineer for CraveHub.
READ FIRST: AGENTS.md; docs/ARCHITECTURE_STATUS.md; docs/implementation-plan.md; docs/srs.md; docs/business-rules.md; docs/database.md; docs/api-spec.md; docs/design-system.md; docs/design.md; docs/qa.md.
OBJECTIVE: Admin customer/order operations.
IN SCOPE: manage, accounts, orders, audit. Dependency gate: T04,T10,T12.
OUT OF SCOPE: unrelated modules, visual redesign, cloud or framework changes.
CONSTRAINTS: localhost only; COD only; locked Django/SQLite stack; approved reference; server owns rules; no paid dependencies or secret commits.
STEPS: 1. Inspect existing files and dependency evidence; stop if missing. 2. Select one coherent task slice and state touched files. 3. Implement using relevant FR/BR/API contracts. 4. Run targeted tests and regression; inspect errors. 5. Update traceability only with evidence.
OUTPUT: Working task slice, tests, diff summary and evidence in docs/qa.md or task log.
ACCEPTANCE CRITERIA: AC-15.
EVIDENCE: command, actual result, regression, changed files and why, explicit UNPROVEN list.
STOP IF: requirement unresolved, architecture boundary conflict, secret required, dependency missing or command fails twice. Do not improvise.
THEN: git status; check diff/secret exclusions; commit "feat: manage orders and customers"; push only if authorized configured remote. Report hash and push result.
```

## T17 — Analytics dashboard
```text
ROLE: Senior Full-stack Engineer for CraveHub.
READ FIRST: AGENTS.md; docs/ARCHITECTURE_STATUS.md; docs/implementation-plan.md; docs/srs.md; docs/business-rules.md; docs/database.md; docs/api-spec.md; docs/design-system.md; docs/design.md; docs/qa.md.
OBJECTIVE: Analytics dashboard.
IN SCOPE: analytics, Chart.js. Dependency gate: T12,T16.
OUT OF SCOPE: unrelated modules, visual redesign, cloud or framework changes.
CONSTRAINTS: localhost only; COD only; locked Django/SQLite stack; approved reference; server owns rules; no paid dependencies or secret commits.
STEPS: 1. Inspect existing files and dependency evidence; stop if missing. 2. Select one coherent task slice and state touched files. 3. Implement using relevant FR/BR/API contracts. 4. Run targeted tests and regression; inspect errors. 5. Update traceability only with evidence.
OUTPUT: Working task slice, tests, diff summary and evidence in docs/qa.md or task log.
ACCEPTANCE CRITERIA: AC-16; fixture reconciliation.
EVIDENCE: command, actual result, regression, changed files and why, explicit UNPROVEN list.
STOP IF: requirement unresolved, architecture boundary conflict, secret required, dependency missing or command fails twice. Do not improvise.
THEN: git status; check diff/secret exclusions; commit "feat: add admin analytics"; push only if authorized configured remote. Report hash and push result.
```

## T18 — Content and media
```text
ROLE: Senior Full-stack Engineer for CraveHub.
READ FIRST: AGENTS.md; docs/ARCHITECTURE_STATUS.md; docs/implementation-plan.md; docs/srs.md; docs/business-rules.md; docs/database.md; docs/api-spec.md; docs/design-system.md; docs/design.md; docs/qa.md.
OBJECTIVE: Content and media.
IN SCOPE: content, media, homepage. Dependency gate: T04,T15.
OUT OF SCOPE: unrelated modules, visual redesign, cloud or framework changes.
CONSTRAINTS: localhost only; COD only; locked Django/SQLite stack; approved reference; server owns rules; no paid dependencies or secret commits.
STEPS: 1. Inspect existing files and dependency evidence; stop if missing. 2. Select one coherent task slice and state touched files. 3. Implement using relevant FR/BR/API contracts. 4. Run targeted tests and regression; inspect errors. 5. Update traceability only with evidence.
OUTPUT: Working task slice, tests, diff summary and evidence in docs/qa.md or task log.
ACCEPTANCE CRITERIA: AC-17; upload negatives.
EVIDENCE: command, actual result, regression, changed files and why, explicit UNPROVEN list.
STOP IF: requirement unresolved, architecture boundary conflict, secret required, dependency missing or command fails twice. Do not improvise.
THEN: git status; check diff/secret exclusions; commit "feat: manage site content"; push only if authorized configured remote. Report hash and push result.
```

## T19 — Contact inquiries
```text
ROLE: Senior Full-stack Engineer for CraveHub.
READ FIRST: AGENTS.md; docs/ARCHITECTURE_STATUS.md; docs/implementation-plan.md; docs/srs.md; docs/business-rules.md; docs/database.md; docs/api-spec.md; docs/design-system.md; docs/design.md; docs/qa.md.
OBJECTIVE: Contact inquiries.
IN SCOPE: content/contact. Dependency gate: T04.
OUT OF SCOPE: unrelated modules, visual redesign, cloud or framework changes.
CONSTRAINTS: localhost only; COD only; locked Django/SQLite stack; approved reference; server owns rules; no paid dependencies or secret commits.
STEPS: 1. Inspect existing files and dependency evidence; stop if missing. 2. Select one coherent task slice and state touched files. 3. Implement using relevant FR/BR/API contracts. 4. Run targeted tests and regression; inspect errors. 5. Update traceability only with evidence.
OUTPUT: Working task slice, tests, diff summary and evidence in docs/qa.md or task log.
ACCEPTANCE CRITERIA: AC-18.
EVIDENCE: command, actual result, regression, changed files and why, explicit UNPROVEN list.
STOP IF: requirement unresolved, architecture boundary conflict, secret required, dependency missing or command fails twice. Do not improvise.
THEN: git status; check diff/secret exclusions; commit "feat: handle inquiries"; push only if authorized configured remote. Report hash and push result.
```

## T20 — Approved UI and 3D polish
```text
ROLE: Senior Full-stack Engineer for CraveHub.
READ FIRST: AGENTS.md; docs/ARCHITECTURE_STATUS.md; docs/implementation-plan.md; docs/srs.md; docs/business-rules.md; docs/database.md; docs/api-spec.md; docs/design-system.md; docs/design.md; docs/qa.md.
OBJECTIVE: Approved UI and 3D polish.
IN SCOPE: frontend assets, templates, design/. Dependency gate: T02,T03,T07,T09,T10,T17,T18.
OUT OF SCOPE: unrelated modules, visual redesign, cloud or framework changes.
CONSTRAINTS: localhost only; COD only; locked Django/SQLite stack; approved reference; server owns rules; no paid dependencies or secret commits.
STEPS: 1. Inspect existing files and dependency evidence; stop if missing. 2. Select one coherent task slice and state touched files. 3. Implement using relevant FR/BR/API contracts. 4. Run targeted tests and regression; inspect errors. 5. Update traceability only with evidence.
OUTPUT: Working task slice, tests, diff summary and evidence in docs/qa.md or task log.
ACCEPTANCE CRITERIA: AC-19; split by page/scene, fallback.
EVIDENCE: command, actual result, regression, changed files and why, explicit UNPROVEN list.
STOP IF: requirement unresolved, architecture boundary conflict, secret required, dependency missing or command fails twice. Do not improvise.
THEN: git status; check diff/secret exclusions; commit "feat: polish cinematic interface"; push only if authorized configured remote. Report hash and push result.
```

## T21 — Full fictional seed
```text
ROLE: Senior Full-stack Engineer for CraveHub.
READ FIRST: AGENTS.md; docs/ARCHITECTURE_STATUS.md; docs/implementation-plan.md; docs/srs.md; docs/business-rules.md; docs/database.md; docs/api-spec.md; docs/design-system.md; docs/design.md; docs/qa.md.
OBJECTIVE: Full fictional seed.
IN SCOPE: seed command, local assets. Dependency gate: T13,T14,T15,T16,T17,T18,T19.
OUT OF SCOPE: unrelated modules, visual redesign, cloud or framework changes.
CONSTRAINTS: localhost only; COD only; locked Django/SQLite stack; approved reference; server owns rules; no paid dependencies or secret commits.
STEPS: 1. Inspect existing files and dependency evidence; stop if missing. 2. Select one coherent task slice and state touched files. 3. Implement using relevant FR/BR/API contracts. 4. Run targeted tests and regression; inspect errors. 5. Update traceability only with evidence.
OUTPUT: Working task slice, tests, diff summary and evidence in docs/qa.md or task log.
ACCEPTANCE CRITERIA: AC-20; counts and financial consistency.
EVIDENCE: command, actual result, regression, changed files and why, explicit UNPROVEN list.
STOP IF: requirement unresolved, architecture boundary conflict, secret required, dependency missing or command fails twice. Do not improvise.
THEN: git status; check diff/secret exclusions; commit "feat: seed academic demo"; push only if authorized configured remote. Report hash and push result.
```

## T22 — QA, local transfer and acceptance
```text
ROLE: Senior QA Engineer for CraveHub.
READ FIRST: AGENTS.md; docs/ARCHITECTURE_STATUS.md; docs/implementation-plan.md; docs/srs.md; docs/business-rules.md; docs/database.md; docs/api-spec.md; docs/design-system.md; docs/design.md; docs/qa.md.
OBJECTIVE: QA, local transfer and acceptance.
IN SCOPE: tests/, docs/, scripts/. Dependency gate: T20,T21.
OUT OF SCOPE: unrelated modules, visual redesign, cloud or framework changes.
CONSTRAINTS: localhost only; COD only; locked Django/SQLite stack; approved reference; server owns rules; no paid dependencies or secret commits.
STEPS: 1. Inspect existing files and dependency evidence; stop if missing. 2. Select one coherent task slice and state touched files. 3. Implement using relevant FR/BR/API contracts. 4. Run targeted tests and regression; inspect errors. 5. Update traceability only with evidence.
OUTPUT: Working task slice, tests, diff summary and evidence in docs/qa.md or task log.
ACCEPTANCE CRITERIA: AC-21 and all NFRs; fresh machine.
EVIDENCE: command, actual result, regression, changed files and why, explicit UNPROVEN list.
STOP IF: requirement unresolved, architecture boundary conflict, secret required, dependency missing or command fails twice. Do not improvise.
THEN: git status; check diff/secret exclusions; commit "test: verify localhost handover"; push only if authorized configured remote. Report hash and push result.
```
