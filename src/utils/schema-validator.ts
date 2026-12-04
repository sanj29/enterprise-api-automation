import Ajv, { JSONSchemaType } from "ajv";

const ajv = new Ajv({ allErrors: true, strict: false });

export function validateSchema<T>(schema: object, payload: unknown): asserts payload is T {
  const validate = ajv.compile(schema);
  if (!validate(payload)) {
    const details = ajv.errorsText(validate.errors, { separator: "\n" });
    throw new Error(`JSON schema validation failed:\n${details}`);
  }
}

export const productSchema = {
  type: "object",
  required: ["id", "title", "price"],
  properties: {
    id: { type: "integer" },
    title: { type: "string", minLength: 1 },
    price: { type: "number", minimum: 0 }
  },
  additionalProperties: true
} as const;
