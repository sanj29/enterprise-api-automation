import { test, expect } from "../fixtures/api.fixture";
import { validateSchema, productSchema } from "../../src/utils/schema-validator";

type Product = {
  id: number;
  title: string;
  price: number;
};

type ProductListResponse = {
  total: number;
  products: Product[];
  limit: number;
};

test.describe("Products API - read operations", () => {
  test("GET /products returns a paginated product collection", async ({ products }) => {
    const response = await products.list(5);
    expect(response.status()).toBe(200);

    const body = (await response.json()) as ProductListResponse;
    expect(body.total).toBeGreaterThan(0);
    expect(body.products).toHaveLength(5);
    expect(body.limit).toBe(5);
    expect(body.products[0]).toHaveProperty("id");
    expect(body.products[0]).toHaveProperty("title");
  });

  test("GET /products/:id returns a product matching the contract", async ({ products }) => {
    const response = await products.getById(1);
    expect(response.status()).toBe(200);

    const product: unknown = await response.json();
    validateSchema<Product>(productSchema, product);
    expect(product.id).toBe(1);
  });

  test("GET /products/search supports a query parameter", async ({ products }) => {
    const response = await products.search("phone");
    expect(response.status()).toBe(200);

    const body = (await response.json()) as ProductListResponse;
    expect(body.products.length).toBeGreaterThan(0);
    expect(body.products[0].title.toLowerCase()).toContain("phone");
  });

  test("GET /products/:id returns 404 for an unknown product", async ({ products }) => {
    const response = await products.getById(999999);
    expect(response.status()).toBe(404);
  });
});
