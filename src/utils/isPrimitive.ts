export default function isPrimitive(value: unknown) {
  const type = typeof value;

  return (
    type === "string" ||
    type === "number" ||
    type === "bigint" ||
    type === "symbol"
  );
}
