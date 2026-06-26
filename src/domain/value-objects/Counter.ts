/**
 * Value Object: Counter
 * Immutable, equality by value. Enforces its own invariants.
 *
 * Holds an integer constrained to the inclusive range [MIN, MAX].
 * Mutating operations return a NEW Counter; at the boundaries the
 * corresponding operation is a no-op (returns an equal Counter).
 */
export class Counter {
  public static readonly MIN = -1000;
  public static readonly MAX = 1000;
  public static readonly INITIAL = 0;

  private readonly value: number;

  private constructor(value: number) {
    this.value = value;
  }

  /** Counter at its initial value (0). */
  public static initial(): Counter {
    return new Counter(Counter.INITIAL);
  }

  /**
   * Creates a Counter from a raw value, clamped into the valid range.
   * Non-integers are floored toward the nearest valid integer.
   */
  public static create(raw: number): Counter {
    if (!Number.isFinite(raw)) {
      return Counter.initial();
    }
    return new Counter(Counter.clamp(Math.trunc(raw)));
  }

  /** Adds 1, capped at MAX. No-op when already at MAX. */
  public increment(): Counter {
    return new Counter(Counter.clamp(this.value + 1));
  }

  /** Subtracts 1, floored at MIN. No-op when already at MIN. */
  public decrement(): Counter {
    return new Counter(Counter.clamp(this.value - 1));
  }

  /** Returns a Counter back at the initial value (0). */
  public reset(): Counter {
    return Counter.initial();
  }

  public get current(): number {
    return this.value;
  }

  public get isAtMax(): boolean {
    return this.value === Counter.MAX;
  }

  public get isAtMin(): boolean {
    return this.value === Counter.MIN;
  }

  public equals(other: Counter): boolean {
    return this.value === other.value;
  }

  private static clamp(value: number): number {
    return Math.min(Counter.MAX, Math.max(Counter.MIN, value));
  }
}
