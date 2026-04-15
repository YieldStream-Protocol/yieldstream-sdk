import BigNumber from 'bignumber.js';

// Enforce high precision for financial data
BigNumber.config({ DECIMAL_PLACES: 7, ROUNDING_MODE: BigNumber.ROUND_DOWN });

const STROOP_MULTIPLIER = new BigNumber(10).pow(7);

/**
 * Safely wraps a string or number in a BigNumber instance.
 */
export function safeBigNumber(value: string | number | BigNumber): BigNumber {
  const bn = new BigNumber(value);
  if (bn.isNaN()) {
    throw new Error(`Invalid numerical value provided: ${value}`);
  }
  return bn;
}

/**
 * Converts a human-readable decimal format (e.g., "10.50")
 * to Soroban's 7-decimal integer stroop format (e.g., "105000000").
 */
export function toStroops(value: string | number): string {
  const bn = safeBigNumber(value);
  return bn.multipliedBy(STROOP_MULTIPLIER).toFixed(0);
}

/**
 * Converts Soroban's 7-decimal integer stroop format (e.g., "105000000")
 * back to a human-readable decimal format (e.g., "10.50").
 */
export function fromStroops(stroops: string | number | bigint): string {
  const bn = safeBigNumber(stroops.toString());
  return bn.dividedBy(STROOP_MULTIPLIER).toFixed(7);
}