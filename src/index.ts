import {
  useCallback,
  useEffect,
  useMemo,
  type DependencyList,
  type EffectCallback,
} from "react";
import checkDeps from "./utils/checkDeps";
import useStableDeepCompare from "./hooks/useStableDeepCompare";

type HookWithDeps = typeof useEffect | typeof useCallback | typeof useMemo;

type HookCallback<H extends HookWithDeps> = H extends typeof useEffect
  ? EffectCallback
  : H extends typeof useCallback
    ? // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
      Function
    : H extends typeof useMemo
      ? () => unknown
      : never;

type HookReturn<H extends HookWithDeps, C> = H extends typeof useEffect
  ? void
  : H extends typeof useCallback
    ? C
    : H extends typeof useMemo
      ? C extends () => infer R
        ? R
        : never
      : never;

export default function useDeepCompare<
  H extends HookWithDeps,
  C extends HookCallback<H>,
>(hook: H, callback: C, deps: DependencyList): HookReturn<H, C> {
  checkDeps(deps);

  const stableDeps = useStableDeepCompare(deps);

  return (hook as (cb: C, stable: DependencyList) => HookReturn<H, C>)(
    callback,
    stableDeps,
  );
}
