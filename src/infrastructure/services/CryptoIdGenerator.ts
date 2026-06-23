import { randomUUID } from "node:crypto";
import { IdGenerator } from "@domain/services/IdGenerator";

/** Infrastructure implementation of the IdGenerator domain interface. */
export class CryptoIdGenerator implements IdGenerator {
  public next(): string {
    return randomUUID();
  }
}
