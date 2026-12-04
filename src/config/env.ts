import "dotenv/config";

export const env = {
  baseUrl: (process.env.API_BASE_URL ?? "https://petstore.swagger.io/v2").replace(/\\/+$/, ""),
  apiToken: process.env.API_TOKEN ?? "",
  timeout: Number(process.env.API_TIMEOUT ?? 30_000)
};

if (!Number.isFinite(env.timeout) || env.timeout <= 0) {
  throw new Error("API_TIMEOUT must be a positive number");
}
