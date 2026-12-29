/** Small helpers that build MongoDB $jsonSchema fragments. */
export type Schema = Record<string, unknown>;

export const id: Schema = { bsonType: "objectId" };
export const idOrNull: Schema = { bsonType: ["objectId", "null"] };
export const date: Schema = { bsonType: "date" };
export const dateOrNull: Schema = { bsonType: ["date", "null"] };
export const bool: Schema = { bsonType: "bool" };
export const obj: Schema = { bsonType: "object" };
export const textOrNull: Schema = { bsonType: ["string", "null"] };
export const any: Schema = {};

export const text = (maxLength = 2000): Schema => ({ bsonType: "string", minLength: 1, maxLength });
export const int = (minimum = 0, maximum?: number): Schema => ({
  bsonType: ["int", "long"],
  minimum,
  ...(maximum === undefined ? {} : { maximum }),
});
/** The only integer allowed to go below zero: ledger points. */
export const signedInt: Schema = { bsonType: ["int", "long"] };
export const oneOf = (...values: string[]): Schema => ({ bsonType: "string", enum: values });
export const list = (items: Schema = {}, maxItems?: number): Schema => ({
  bsonType: "array",
  items,
  ...(maxItems === undefined ? {} : { maxItems }),
});

/** Object whose listed fields are all required and where unknown fields are refused. */
export const strict = (properties: Record<string, Schema>, optional: string[] = []): Schema => ({
  bsonType: "object",
  required: Object.keys(properties).filter((key) => !optional.includes(key)),
  additionalProperties: false,
  properties,
});
