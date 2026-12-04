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

  test("GET /pet/:petId returns a created pet matching the contract", async ({ pets }) => {
    // Do not rely on Swagger Petstore's sample ID 1: demo data is mutable
    // and can be reset or removed. Create isolated data for this test.
    const petId = Date.now();
    const createResponse = await pets.create({
      id: petId,
      name: "Schema Validation Test Pet",
      photoUrls: [],
      status: "available"
    });
    expect(createResponse.status()).toBe(200);

    try {
      const response = await pets.getById(petId);
      expect(response.status()).toBe(200);

      const pet: unknown = await response.json();
      validateSchema<Pet>(petSchema, pet);
      expect(pet.id).toBe(petId);
    } finally {
      const cleanupResponse = await pets.remove(petId);
      expect(cleanupResponse.status()).toBe(200);
    }
  });

  test("GET /pet/:petId returns 404 for an unknown pet", async ({ pets }) => {
    const response = await pets.getById(999999999);
    expect(response.status()).toBe(404);
  });
});
