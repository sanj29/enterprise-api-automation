import { test as base, expect } from "@playwright/test";
import { ApiClient } from "../../src/clients/api-client";
import { ProductsClient } from "../../src/clients/products.client";

type ApiFixtures = {
  api: ApiClient;
  products: ProductsClient;
};

export const test = base.extend<ApiFixtures>({
  api: async ({ request }, use) => {
    await use(new ApiClient(request));
  },
  products: async ({ api }, use) => {
    await use(new ProductsClient(api));
  }
});

export { expect };
