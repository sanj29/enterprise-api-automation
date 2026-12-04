import "dotenv/config";

const configuredBaseUrl = process.env.API_BASE_URL ?? "https://petstore.swagger.io/v2";

export const env = {
  baseUrl: configuredBaseUrl.endsWith("/")
    ? configuredBaseUrl.slice(0, -1)
    : configuredBaseUrl,
  apiToken: process.env.API_TOKEN ?? "",
  timeout: Number(process.env.API_TIMEOUT ?? 30_000)
};

if (!Number.isFinite(env.timeout) || env.timeout <= 0) {
  throw new Error("API_TIMEOUT must be a positive number");
}
