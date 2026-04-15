import { xdr, scValToNative } from '@stellar/stellar-sdk';
import { safeBigNumber } from './math-helpers';

/**
* Intercepts raw XDR responses from the RPC and decodes them into standard TS types.
*/
export function parseSorobanResult(resultXdr: string): any {
  if (!resultXdr) return null;

  try {
    const parsedXdr = xdr.ScVal.fromXDR(resultXdr, 'base64');
    const nativeVal = scValToNative(parsedXdr);

    // Convert BigInts from i128 responses directly into safe string representations
    if (typeof nativeVal === 'bigint') {
      return nativeVal.toString();
    }

    return nativeVal;
  } catch (error) {
    console.error("Failed to parse Soroban XDR result:", error);
    throw new Error("XDR Parsing failed. Invalid contract response format.");
  }
}