import { renderHook } from "@testing-library/react";
import { useCallback, useEffect, useMemo } from "react";
import { describe, expect, it } from "vitest";
import useDeepCompare from "./index";

describe("useDeepCompare", () => {
  it("does not re-run useEffect when deps are deeply equal", () => {
    const effectRuns = { current: 0 };

    const { rerender } = renderHook(
      ({ deps }) => {
        useDeepCompare(useEffect, () => {
          effectRuns.current += 1;
        }, deps);
      },
      { initialProps: { deps: [{ a: 1 }] } },
    );

    expect(effectRuns.current).toBe(1);

    rerender({ deps: [{ a: 1 }] });
    expect(effectRuns.current).toBe(1);

    rerender({ deps: [{ a: 2 }] });
    expect(effectRuns.current).toBe(2);
  });

  it("returns a stable useCallback when deps are deeply equal", () => {
    const { result, rerender } = renderHook(
      ({ deps }) =>
        useDeepCompare(useCallback, () => deps[0], deps),
      { initialProps: { deps: [{ a: 1 }] } },
    );

    const firstCallback = result.current;
    rerender({ deps: [{ a: 1 }] });
    expect(result.current).toBe(firstCallback);

    rerender({ deps: [{ a: 2 }] });
    expect(result.current).not.toBe(firstCallback);
  });

  it("returns the same useMemo value when deps are deeply equal", () => {
    const factoryRuns = { current: 0 };

    const { result, rerender } = renderHook(
      ({ deps }) =>
        useDeepCompare(
          useMemo,
          () => {
            factoryRuns.current += 1;
            return { value: deps[0] };
          },
          deps,
        ),
      { initialProps: { deps: [{ a: 1 }] } },
    );

    const firstValue = result.current;
    expect(factoryRuns.current).toBe(1);

    rerender({ deps: [{ a: 1 }] });
    expect(result.current).toBe(firstValue);
    expect(factoryRuns.current).toBe(1);

    rerender({ deps: [{ a: 2 }] });
    expect(result.current).not.toBe(firstValue);
    expect(factoryRuns.current).toBe(2);
  });

  it("re-runs useEffect when a nested value changes", () => {
    const effectRuns = { current: 0 };

    const { rerender } = renderHook(
      ({ deps }) => {
        useDeepCompare(useEffect, () => {
          effectRuns.current += 1;
        }, deps);
      },
      { initialProps: { deps: [{ nested: { a: 1 } }] } },
    );

    expect(effectRuns.current).toBe(1);

    rerender({ deps: [{ nested: { a: 1 } }] });
    expect(effectRuns.current).toBe(1);

    rerender({ deps: [{ nested: { a: 2 } }] });
    expect(effectRuns.current).toBe(2);
  });
});
