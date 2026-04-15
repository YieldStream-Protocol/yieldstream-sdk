# Contributing to YieldStream SDK

Contributions are welcome! As a DeFi middleware SDK, **safety and precision are our top priorities.** 1. **Testing:** Any modifications to `math-helpers.ts` or XDR parsing logic MUST be accompanied by comprehensive Jest tests covering floating-point limits and edge cases.
2. **Types:** Avoid using `any` unless strictly interfacing with un-typed XDR responses from `@stellar/stellar-sdk`.