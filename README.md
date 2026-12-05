# Enterprise API Automation Framework

[![API Automation](https://github.com/sanj29/enterprise-api-automation/actions/workflows/api-tests.yml/badge.svg?branch=master)](https://github.com/sanj29/enterprise-api-automation/actions/workflows/api-tests.yml)
![Playwright](https://img.shields.io/badge/Playwright-API%20Testing-2EAD33?logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict%20Mode-3178C6?logo=typescript&logoColor=white)

A TypeScript API automation framework using **Playwright APIRequestContext** against the public Swagger Petstore sample API. It demonstrates reusable API clients, typed fixtures, CRUD lifecycle coverage, JSON schema validation, and multi-version CI execution.

**Repository:** [sanj29/enterprise-api-automation](https://github.com/sanj29/enterprise-api-automation)

## At a glance

| Area | Implementation |
|---|---|
| Language / runner | TypeScript, Playwright Test |
| HTTP layer | Playwright APIRequestContext |
| Design | Generic API client, resource client, custom fixtures |
| Contract checks | Ajv JSON schema validation |
| Sample service | Swagger Petstore |
| CI | GitHub Actions on Node.js 20 and 22 |
| Reporting | Playwright HTML + JSON, GitHub Actions job summary |

## Architecture

```mermaid
flowchart TD
    A[GitHub Actions / Local CLI] --> B[Playwright Test Runner]
    B --> C[Custom API Fixtures]
    C --> D[Pets Client]
    D --> E[Reusable API Client]
    E --> F[Playwright APIRequestContext]
    F --> G[Swagger Petstore API]
    B --> H[Assertions]
    H --> I[Ajv Schema Validator]
    B --> J[HTML / JSON Reports]
    J --> K[GitHub Actions Job Summary]
    J --> L[Workflow Artifacts]
```

### Project structure

```text
.
├── .github/workflows/api-tests.yml
├── scripts/ci-summary.mjs
├── src/
│   ├── clients/
│   │   ├── api-client.ts
│   │   └── pets.client.ts
│   ├── config/env.ts
│   └── utils/schema-validator.ts
├── tests/
│   ├── api/
│   │   ├── pets.get.spec.ts
│   │   └── pets.write.spec.ts
│   └── fixtures/api.fixture.ts
├── .env.example
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

## Capabilities and coverage

- Reusable HTTP client for common request handling.
- Resource-oriented `PetsClient` methods for find, read, create, update, and delete operations.
- Custom fixtures to provide clients to test cases.
- Positive and negative API scenarios.
- Response payload and JSON schema validation using Ajv.
- Pet CRUD lifecycle coverage.
- Environment-driven base URL and optional bearer token configuration.
- Node.js 20/22 CI matrix, job summaries, and downloadable reports.

## Quick start

**Prerequisites:** Node.js 20 or 22 and npm.

```bash
git clone https://github.com/sanj29/enterprise-api-automation.git
cd enterprise-api-automation
npm install
cp .env.example .env
npm run typecheck
npm run test:api
```

### Useful commands

```bash
npm run test:api      # Run API test suite
npm run typecheck     # TypeScript validation
npm run report        # Open latest HTML report
npm run test:debug    # Debug tests with Playwright
npm test              # Run all configured tests
```

### Configuration

The default API base URL is `https://petstore.swagger.io/v2`.

| Variable | Purpose |
|---|---|
| `API_BASE_URL` | Override the target API base URL |
| `API_TOKEN` | Optional bearer token, if supported by the target |

Copy `.env.example` to `.env` for local overrides. Never commit real secrets, tokens, or customer data.

## CI and reports

The [API Automation GitHub Actions workflow](https://github.com/sanj29/enterprise-api-automation/actions/workflows/api-tests.yml) runs on Node.js 20 and 22. It installs dependencies, performs TypeScript validation, executes the API tests, publishes a test summary, and uploads Playwright reports and test results.

To inspect evidence:

1. Open [GitHub Actions runs](https://github.com/sanj29/enterprise-api-automation/actions).
2. Select the latest successful or failed run and open its Node.js job.
3. Review **API Automation Results** in the job summary.
4. Download the `api-playwright-report-node-<version>` artifact.
5. Open `playwright-report/index.html` locally for the interactive HTML report.

## Project status and known limitations

**Status: Active portfolio project; framework foundation merged.** The latest recorded workflow run (run #32, 4 Dec 2026) completed successfully. Both Node.js matrix jobs have passed.

- The tests target Swagger Petstore, a shared public demo service, not an isolated or SLA-backed test environment.
- Write operations mutate shared sample data and can be affected by other users, service resets, or concurrent test executions.
- The write lifecycle uses a dedicated high numeric pet ID; avoid running multiple copies of the write suite concurrently against the same public service.
- The current suite is a functional automation demonstration, not a production API certification or performance test.
- Authentication strategies, expanded negative/boundary data, contract versioning, sensitive-field masking, isolated test data management, and performance checks remain roadmap items.

## Roadmap

- Add API key, bearer token, and OAuth 2.0 authentication examples.
- Expand negative, boundary-value, and contract compatibility tests.
- Add reusable versioned schemas and response validation.
- Add request/response logging with sensitive-field masking.
- Add environment profiles and safer test-data lifecycle management.
- Add API performance checks and configurable quality gates.

## Security

Use isolated, non-production environments for client work. Keep credentials in local environment variables or GitHub Actions secrets and mask sensitive values in logs and reports.

## License

A license has not yet been selected. All rights and reuse terms should be clarified before external redistribution or commercial use.



## Sample execution report

The Playwright HTML report provides a searchable, filterable view of API test execution. Results are grouped by specification and show endpoint-oriented scenario descriptions, source file and line, execution duration, and pass/fail status.

The supplied API HTML report capture shows **4 tests passed, 0 failed, 0 flaky, and 0 skipped**, covering:
- `GET /pet/findByStatus` — returns pets for an allowed status.
- `GET /pet/:petId` — returns a created pet matching the contract.
- `GET /pet/:petId` — returns 404 for an unknown pet.
- Pet lifecycle — creates, reads, updates, and deletes a pet.

The captured report shows a total execution time of approximately **1.8 seconds**. The Node.js 20 CI summary separately recorded 4/4 passed in 1.82 seconds.

[Open the API workflow run and its report artifacts](https://github.com/sanj29/enterprise-api-automation/actions/runs/47409684183) · [Browse workflow history](https://github.com/sanj29/enterprise-api-automation/actions/workflows/api-tests.yml)

To inspect the interactive report, download the `api-playwright-report-node-<version>` artifact from the workflow run and open `playwright-report/index.html` locally.

## CI evidence snapshot — API tests (Node.js 20)

The supplied GitHub Actions job-summary capture records a successful API test execution:

| Metric | Result |
|---|---:|
| Overall status | **PASSED** |
| Total tests | 4 |
| Passed | 4 |
| Failed | 0 |
| Flaky | 0 |
| Skipped | 0 |
| Duration | 1.82s |
| Node.js | v20.20.2 |

[Open the source GitHub Actions run](https://github.com/sanj29/enterprise-api-automation/actions/runs/47409684183) · [Open workflow history](https://github.com/sanj29/enterprise-api-automation/actions/workflows/api-tests.yml)
