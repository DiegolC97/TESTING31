"use client";

import { useCallback, useMemo, useState } from "react";

import { Counter } from "@/domain/value-objects/Counter";

export interface UseCounter {
  /** Current counter value, within [Counter.MIN, Counter.MAX]. */
  value: number;
  /** Adds 1, capped at Counter.MAX. No-op at the upper bound. */
  increment: () => void;
  /** Subtracts 1, floored at Counter.MIN. No-op at the lower bound. */
  decrement: () => void;
  /** Returns the value to 0. */
  reset: () => void;
  /** True when the value is at the upper bound (increment is a no-op). */
  isAtMax: boolean;
  /** True when the value is at the lower bound (decrement is a no-op). */
  isAtMin: boolean;
}

/**
 * React adapter over the domain Counter value object.
 * All bounds/reset rules live in the domain; this hook only holds
 * the current Counter in React state and re-renders on change.
 */
export function useCounter(): UseCounter {
  const [counter, setCounter] = useState<Counter>(() => Counter.initial());

  const increment = useCallback(() => {
    setCounter((current) => current.increment());
  }, []);

  const decrement = useCallback(() => {
    setCounter((current) => current.decrement());
  }, []);

  const reset = useCallback(() => {
    setCounter((current) => current.reset());
  }, []);

  return useMemo(
    () => ({
      value: counter.current,
      increment,
      decrement,
      reset,
      isAtMax: counter.isAtMax,
      isAtMin: counter.isAtMin,
    }),
    [counter, increment, decrement, reset],
  );
}
