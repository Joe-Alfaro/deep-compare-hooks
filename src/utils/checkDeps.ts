import hasOnlyPrimitiveValues from "./hasOnlyPrimitiveValues";

export default function checkDeps(deps?: readonly unknown[]) {
  if (process.env.NODE_ENV !== "production") {
    if (!deps) {
      throw new Error("If not using a dependency array just use React hook");
    }

    if (!deps.length) {
      throw new Error("If not using dependencies just use React hook");
    }

    if (hasOnlyPrimitiveValues(deps)) {
      throw new Error(
        "If not using non primitive dependencies just use React hook"
      );
    }
  }
}
