# API Reference

## `YieldStreamClient`
The primary interface for the protocol.
### Parameters
* `rpcUrl`: The Stellar RPC endpoint.
* `networkPassphrase`: Identifies the target network (`Networks.TESTNET` or `Networks.PUBLIC`).
* `contractId`: The StrKey of the deployed YieldStream Vault contract.
* `keypair` (Optional): Required only if invoking state-changing methods (like `deposit` or `withdraw`).

## Safe Mathematics (`bignumber.js`)
**CRITICAL:** In DeFi, floating-point math errors can lead to stolen funds or locked capital. Native JavaScript `number` types lose precision when dealing with large 7-decimal Soroban integers (i128 values).

The `@yieldstream/sdk` uses `bignumber.js` internally for all `toStroops` and `fromStroops` conversions. We require developers to pass amounts as `string` values (e.g., `"10.5"`) to bypass native JS floating-point issues entirely.