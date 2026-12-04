import { test as base, expect, request as playwrightRequest } from "@playwright/test";
import { ApiClient } from "../../src/clients/api-client";
import { PetsClient } from "../../src/clients/pets.client";
import { env } from "../../src/config/env";

type ApiFixtures = {
  api: ApiClient;
  pets: PetsClient;
};

export const test = base.extend<ApiFixtures>({
  api: async ({}, use) => {
    // Create the API context explicitly so every client uses the configured
    // service URL and timeout, independent of Playwright's built-in fixture.
    const context = await playwrightRequest.newContext({
      baseURL: env.baseUrl,
      timeout: env.timeout,
      extraHTTPHeaders: {
        Accept: "application/json",
        ...(env.apiToken ? { Authorization: `Bearer ${env.apiToken}` } : {})
      }
    });

    try {
      await use(new ApiClient(context));
    } finally {
      await context.dispose();
    }
  },
  pets: async ({ api }, use) => {
    await use(new PetsClient(api));
  }
});

export { expect };
