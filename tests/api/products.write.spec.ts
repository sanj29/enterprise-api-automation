import { test, expect } from "../fixtures/api.fixture";

test.describe("Products API - write operations", () => {
  test("POST /products/add creates a product representation", async ({ products }) => {
    const response = await products.create({
      title: "Framework API test product",
      price: 29.99,
      description: "Created by the Playwright API automation suite"
    });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.id).toBeTruthy();
    expect(body.title).toBe("Framework API test product");
    expect(body.price).toBe(29.99);
  });

  test("PUT /products/:id updates a product representation", async ({ products }) => {
    const response = await products.update(1, { title: "Updated API test product" });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body.title).toBe("Updated API test product");
  });

  test("DELETE /products/:id returns the deleted product representation", async ({ products }) => {
    const response = await products.remove(1);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body.isDeleted).toBe(true);
  });
});
