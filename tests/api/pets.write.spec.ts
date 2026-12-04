import { test, expect } from "../fixtures/api.fixture";

const testPetId = 987654321;

test.describe("Swagger Petstore API - write operations", () => {
  test("POST /pet creates a pet representation", async ({ pets }) => {
    const response = await pets.create({
      id: testPetId,
      name: "Playwright API Test Pet",
      photoUrls: [],
      status: "available"
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.id).toBe(testPetId);
    expect(body.name).toBe("Playwright API Test Pet");
  });

  test("PUT /pet updates a pet representation", async ({ pets }) => {
    const response = await pets.update({
      id: testPetId,
      name: "Updated Playwright API Test Pet",
      photoUrls: [],
      status: "sold"
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.id).toBe(testPetId);
    expect(body.name).toBe("Updated Playwright API Test Pet");
    expect(body.status).toBe("sold");
  });

  test("DELETE /pet/:petId removes the test pet", async ({ pets }) => {
    const response = await pets.remove(testPetId);
    expect(response.status()).toBe(200);
  });
});
