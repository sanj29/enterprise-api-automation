import { test as base, expect } from "@playwright/test";
import { ApiClient } from "../../src/clients/api-client";
import { PetsClient } from "../../src/clients/pets.client";

type ApiFixtures = {
  api: ApiClient;
  pets: PetsClient;
};

export const test = base.extend<ApiFixtures>({
  api: async ({ request }, use) => {
    await use(new ApiClient(request));
  },
  pets: async ({ api }, use) => {
    await use(new PetsClient(api));
  }
});

export { expect };
