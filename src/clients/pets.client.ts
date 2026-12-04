import { ApiClient } from "./api-client";

export interface PetPayload {
  id?: number;
  name: string;
  photoUrls: string[];
  status?: "available" | "pending" | "sold";
  category?: { id?: number; name?: string };
  tags?: Array<{ id?: number; name?: string }>;
}

export class PetsClient {
  constructor(private readonly api: ApiClient) {}

  findByStatus(status: "available" | "pending" | "sold") {
    return this.api.get("/pet/findByStatus", { status });
  }

  getById(id: number) {
    return this.api.get(`/pet/${id}`);
  }

  create(payload: PetPayload) {
    return this.api.post("/pet", payload);
  }

  update(payload: PetPayload) {
    return this.api.put("/pet", payload);
  }

  remove(id: number) {
    return this.api.delete(`/pet/${id}`);
  }
}
