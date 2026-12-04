# Enterprise API Automation

An API automation framework built with **Playwright APIRequestContext** and **TypeScript**. It demonstrates reusable API clients, typed fixtures, CRUD coverage, JSON schema validation, and GitHub Actions CI.

## Technology

- Playwright Test and APIRequestContext
- TypeScript (strict mode)
- Ajv for JSON schema validation
- GitHub Actions CI (Node.js 20 and 22)
- Playwright HTML and JSON reports

## Project structure

```text
.
├── .github/workflows/api-tests.yml
├── src/
│   ├── clients/
│   │   ├── api-client.ts
│   │   └── products.client.ts
│   ├── config/env.ts
│   └── utils/schema-validator.ts
├── tests/
│   ├── api/
│   │   ├── products.get.spec.ts
│   │   └── products.write.spec.ts
│   └── fixtures/api.fixture.ts
├── .env.example
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

## Getting started

Requirements: Node.js 20 or 22 and npm.

```bash
npm install
cp .env.example .env
npm run typecheck
npm run test:api
```

The default base URL is [DummyJSON](https://dummyjson.com), a public demo API. Override it with `API_BASE_URL` in `.env`. Set `API_TOKEN` for bearer-token APIs. Never commit real credentials.

## Available commands

| Command | Purpose |
|---|---|
| `npm test` | Run the complete Playwright suite |
| `npm run test:api` | Run API tests |
| `npm run typecheck` | Run TypeScript checks |
| `npm run report` | Open the latest HTML report |
| `npm run test:debug` | Run tests in Playwright debug mode |

## Current coverage

- Product collection, detail, and search endpoints
- Positive and not-found response handling
- Create, update, and delete request examples
- JSON schema validation for product responses
- Reusable API client and fixture layers
- CI execution on Node.js 20 and 22

> **Test environment note:** DummyJSON simulates write operations; created, updated, and deleted resources are not persisted. These tests validate the API response contract, not durable database state.

## Reporting

Playwright generates an HTML report in `playwright-report/` and a machine-readable JSON report in `test-results/results.json`. CI uploads both as workflow artifacts, including traces retained on failure.

## Security

- Keep secrets in GitHub Actions secrets or local environment variables.
- Do not commit `.env` files, access tokens, or customer data.
- Use test accounts and non-production environments.

## Roadmap

- Authentication strategies (bearer token, API key, OAuth 2.0)
- Negative and boundary-value test data
- Schema versioning and reusable contract schemas
- Request/response logging with sensitive-field masking
- Environment profiles and test data management
- API performance checks and quality gates

## License

To be selected.
