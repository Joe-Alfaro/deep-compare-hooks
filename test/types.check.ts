import { useCallback, useEffect, useMemo } from "react";
import useDeepCompare from "../src/index";

// useEffect — void return, EffectCallback
useDeepCompare(useEffect, () => {}, [{ a: 1 }]);
useDeepCompare(useEffect, () => () => {}, [{ a: 1 }]);

// useCallback — returns the callback type
const memoizedFunction = useDeepCompare(useCallback, () => {}, [{ a: 1 }]);
memoizedFunction satisfies () => void;

const memoizedWithArgs = useDeepCompare(
  useCallback,
  (a: string, b: number) => a + b,
  [{ a: 1 }],
);
memoizedWithArgs satisfies (a: string, b: number) => string;

// useMemo — returns the memoized value type
const memoizedValue = useDeepCompare(useMemo, () => 42, [{ a: 1 }]);
memoizedValue satisfies number;

const memoizedObject = useDeepCompare(
  useMemo,
  () => ({ foo: "bar" as const }),
  [{ a: 1 }],
);
memoizedObject satisfies { foo: "bar" };

// @ts-expect-error — deps are required
useDeepCompare(useEffect, () => {}, undefined);
