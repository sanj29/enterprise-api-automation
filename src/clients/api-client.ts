import {
  APIRequestContext,
  APIResponse,
  expect
} from "@playwright/test";

export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  // Keep requests relative to the configured API base path (for example /v2).
  // A leading slash would reset the URL path and silently drop that prefix.
  private normalizePath(path: string): string {
    return path.replace(/^\\/+/, "");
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
