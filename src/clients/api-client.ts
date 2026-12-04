import {
  APIRequestContext,
  APIResponse,
  expect
} from "@playwright/test";

export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  get(path: string, params?: Record<string, string | number | boolean>) {
    return this.request.get(path, { params });
  }

  post(path: string, data?: unknown) {
    return this.request.post(path, { data });
  }

  put(path: string, data?: unknown) {
    return this.request.put(path, { data });
  }

  patch(path: string, data?: unknown) {
    return this.request.patch(path, { data });
  }

  delete(path: string) {
    return this.request.delete(path);
  }

  async expectStatus(response: APIResponse, status: number) {
    expect(response.status()).toBe(status);
  }

  async expectJson(response: APIResponse) {
    expect(response.headers()["content-type"]).toContain("application/json");
    return response.json() as Promise<Record<string, unknown>>;
  }
}
