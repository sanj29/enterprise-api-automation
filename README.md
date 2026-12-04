# Enterprise API Automation

An API automation framework built with **Playwright APIRequestContext** and **TypeScript**, using the public Swagger Petstore sample API. It demonstrates reusable API clients, typed fixtures, CRUD coverage, JSON schema validation, and GitHub Actions CI.

## Technology

- Playwright Test and APIRequestContext
- TypeScript (strict mode)
- Ajv for JSON schema validation
- Swagger Petstore OpenAPI sample service
- GitHub Actions CI (Node.js 20 and 22)
- Playwright HTML and JSON reports

## Project structure

```text
.
├── .github/workflows/api-tests.yml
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

## Getting started

Requirements: Node.js 20 or 22 and npm.

```bash
npm install
cp .env.example .env
npm run typecheck
npm run test:api
```

The default base URL is `https://petstore.swagger.io/v2`. Override it with `API_BASE_URL` in `.env`. Never commit real credentials.

## Available commands

| Command | Purpose |
|---|---|
| `npm test` | Run the complete Playwright suite |
| `npm run test:api` | Run API tests |
| `npm run typecheck` | Run TypeScript checks |
| `npm run report` | Open the latest HTML report |
| `npm run test:debug` | Run tests in Playwright debug mode |

## Current coverage

- Find pets by status
- Retrieve pet details and validate the response schema
- Handle unknown pet IDs
- Create, update, and delete a test pet
- Reusable API client and fixture layers
- CI execution on Node.js 20 and 22

## Test environment considerations

Swagger Petstore is a shared public demo service, not an isolated test environment. Write operations modify shared sample data and may be affected by concurrent users or service resets. The write suite uses a dedicated high numeric pet ID; avoid running multiple copies of the write suite concurrently against the same service. These tests are portfolio demonstrations, not production-data tests.

## Reporting

Playwright generates an HTML report in `playwright-report/` and a machine-readable JSON report in `test-results/results.json`. CI uploads both as workflow artifacts, including traces retained on failure.

## Security

- Keep secrets in GitHub Actions secrets or local environment variables.
- Do not commit `.env` files, access tokens, or customer data.
- Use isolated test accounts and non-production environments for real client projects.

## Roadmap

- Authentication strategies (API key, bearer token, OAuth 2.0)
- Negative and boundary-value test data
- Schema versioning and reusable contract schemas
- Request/response logging with sensitive-field masking
- Environment profiles and test data management
- API performance checks and quality gates

## License

To be selected.
