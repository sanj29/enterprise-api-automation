import Ajv from "ajv";

const ajv = new Ajv({ allErrors: true, strict: false });

export function validateSchema<T>(schema: object, payload: unknown): asserts payload is T {
  const validate = ajv.compile(schema);
  if (!validate(payload)) {
    const details = ajv.errorsText(validate.errors, { separator: "\n" });
    throw new Error(`JSON schema validation failed:\n${details}`);
  }
}

export const petSchema = {
  type: "object",
  required: ["id", "name", "photoUrls"],
  properties: {
    id: { type: "integer" },
    name: { type: "string", minLength: 1 },
    photoUrls: { type: "array", items: { type: "string" } },
    status: { type: "string", enum: ["available", "pending", "sold"] }
  },
  additionalProperties: true
} as const;
