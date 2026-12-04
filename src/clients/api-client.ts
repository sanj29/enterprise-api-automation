import {
  APIRequestContext,
  APIResponse,
  expect
} from "@playwright/test";

export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  // Preserve the configured API prefix (for example /v2). A leading slash
  // would otherwise reset URL resolution to the host root.
  private normalizePath(path: string): string {
    while (path.startsWith("/")) path = path.slice(1);
    return path;
  }

  get(path: string, params?: Record<string, string | number | boolean>) {
    return this.request.get(this.normalizePath(path), { params });
  }

  post(path: string, data?: unknown) {
    return this.request.post(this.normalizePath(path), { data });
  }

  put(path: string, data?: unknown) {
    return this.request.put(this.normalizePath(path), { data });
  }

  patch(path: string, data?: unknown) {
    return this.request.patch(this.normalizePath(path), { data });
  }

  delete(path: string) {
    return this.request.delete(this.normalizePath(path));
  }

  async expectStatus(response: APIResponse, status: number) {
    expect(response.status()).toBe(status);
  }

  async expectJson(response: APIResponse) {
    expect(response.headers()["content-type"]).toContain("application/json");
    return response.json() as Promise<Record<string, unknown>>;
  }
}
