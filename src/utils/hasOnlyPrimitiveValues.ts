import isPrimitive from "./isPrimitive";

export default function hasOnlyPrimitiveValues(
  deps: readonly unknown[],
): boolean {
  return deps.every(isPrimitive);
}
