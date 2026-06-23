/**
 * Domain service interface for generating unique identities.
 * The domain owns the *contract*; infrastructure provides the implementation.
 */
export interface IdGenerator {
  next(): string;
}
