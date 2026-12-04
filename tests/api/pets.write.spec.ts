import { test, expect } from "../fixtures/api.fixture";

const testPetId = 987654321;

test.describe("Swagger Petstore API - pet lifecycle", () => {
  test("creates, reads, updates and deletes a pet", async ({ pets }) => {
    const createResponse = await pets.create({
      id: testPetId,
      name: "Playwright API Test Pet",
      photoUrls: [],
      status: "available"
    });

    expect(createResponse.status()).toBe(200);
    const created = await createResponse.json();
    expect(created.id).toBe(testPetId);
    expect(created.name).toBe("Playwright API Test Pet");

    const readResponse = await pets.getById(testPetId);
    expect(readResponse.status()).toBe(200);
    const readPet = await readResponse.json();
    expect(readPet.id).toBe(testPetId);

    const updateResponse = await pets.update({
      id: testPetId,
      name: "Updated Playwright API Test Pet",
      photoUrls: [],
      status: "sold"
    });

    expect(updateResponse.status()).toBe(200);
    const updated = await updateResponse.json();
    expect(updated.id).toBe(testPetId);
    expect(updated.name).toBe("Updated Playwright API Test Pet");
    expect(updated.status).toBe("sold");

    const deleteResponse = await pets.remove(testPetId);
    expect(deleteResponse.status()).toBe(200);

    const verifyDeletedResponse = await pets.getById(testPetId);
    expect(verifyDeletedResponse.status()).toBe(404);
  });
});
