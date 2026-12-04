import { ApiClient } from "./api-client";

export interface ProductPayload {
  title: string;
  price?: number;
  description?: string;
}

export class ProductsClient {
  constructor(private readonly api: ApiClient) {}

  list(limit = 10) {
    return this.api.get("/products", { limit });
  }

  getById(id: number) {
    return this.api.get(`/products/${id}`);
  }

  search(query: string) {
    return this.api.get("/products/search", { q: query });
  }

  create(payload: ProductPayload) {
    return this.api.post("/products/add", payload);
  }

  update(id: number, payload: Partial<ProductPayload>) {
    return this.api.put(`/products/${id}`, payload);
  }

  remove(id: number) {
    return this.api.delete(`/products/${id}`);
  }
}
