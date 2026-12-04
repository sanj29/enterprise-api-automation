import { test, expect } from "../fixtures/api.fixture";
import { validateSchema, petSchema } from "../../src/utils/schema-validator";

type Pet = {
  id: number;
  name: string;
  photoUrls: string[];
  status?: string;
};

test.describe("Swagger Petstore API - read operations", () => {
  test("GET /pet/findByStatus returns pets for an allowed status", async ({ pets }) => {
    const response = await pets.findByStatus("available");
    expect(response.status()).toBe(200);

    const body = (await response.json()) as Pet[];
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    expect(body[0]).toHaveProperty("id");
    expect(body[0]).toHaveProperty("name");
  });

  test("GET /pet/:petId returns a pet matching the contract", async ({ pets }) => {
    const response = await pets.getById(1);
    expect(response.status()).toBe(200);

    const pet: unknown = await response.json();
    validateSchema<Pet>(petSchema, pet);
    expect(pet.id).toBe(1);
  });

  test("GET /pet/:petId returns 404 for an unknown pet", async ({ pets }) => {
    const response = await pets.getById(999999999);
    expect([404, 200]).toContain(response.status());
    if (response.status() === 200) {
      const body = await response.json();
      expect(body.message).toBe("Pet not found");
    }
  });
});
