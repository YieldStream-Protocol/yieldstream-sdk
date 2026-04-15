import { Contract, nativeToScVal, TransactionBuilder, Account, rpc } from '@stellar/stellar-sdk';
import { YieldStreamClient } from '../client';
import { toStroops, fromStroops } from '../utils/math-helpers';
import { parseSorobanResult } from '../utils/xdr-parser';

export class VaultModule {
private client: YieldStreamClient;

constructor(client: YieldStreamClient) {
    this.client = client;
  }

  /**
   * Deposits underlying assets into the vault to mint ysTokens.
   * @param amount The amount in human-readable decimals (e.g., "10.5")
   * @returns Transaction hash of the successful deposit
   */
  public async deposit(amount: string | number): Promise<string> {
    const signer = this.client.requireSigner();
    const contract = new Contract(this.client.contractId);
    const amountInStroops = toStroops(amount);

    const call = contract.call(
      'deposit',
      nativeToScVal(signer.publicKey(), { type: 'address' }),
      nativeToScVal(amountInStroops, { type: 'i128' })
    );

    // TODO: Implement transaction simulation endpoint before submitting deposits to check for failures
    return this.buildAndSubmit(call, signer);
  }

  /**
   * Withdraws underlying assets by burning ysTokens.
   * @param shares The amount of ysTokens to burn in human-readable decimals
   */
  public async withdraw(shares: string | number): Promise<string> {
    const signer = this.client.requireSigner();
    const contract = new Contract(this.client.contractId);
    const sharesInStroops = toStroops(shares);

    const call = contract.call(
      'withdraw',
      nativeToScVal(signer.publicKey(), { type: 'address' }),
      nativeToScVal(sharesInStroops, { type: 'i128' })
    );

    return this.buildAndSubmit(call, signer);
  }

  /**
   * Reads the current exchange rate (ratio of ysTokens to the underlying asset).
   */
  public async getExchangeRate(): Promise<string> {
    const contract = new Contract(this.client.contractId);
    const call = contract.call('get_exchange_rate');

    try {
      const result = await this.client.rpcServer.simulateTransaction({
        transaction: call as any
      } as any);

      if (rpc.Api.isSimulationSuccess(result) && result.result?.retval) {
         const rawStroops = parseSorobanResult(result.result.retval as any);
         return fromStroops(rawStroops);
      }
      return "1.0000000"; // Default 1:1 on empty vault
    } catch (error) {
      console.error("Failed to fetch exchange rate:", error);
      throw error;
    }
  }

  private async buildAndSubmit(operation: any, signer: any): Promise<string> {
    const sourceAccount = new Account(signer.publicKey(), "0");

    const tx = new TransactionBuilder(sourceAccount, {
      fee: "1000",
      networkPassphrase: this.client.networkPassphrase,
    })
    .addOperation(operation)
    .setTimeout(30)
    .build();

    tx.sign(signer);
    const response = await this.client.rpcServer.sendTransaction(tx);
    return response.hash;
  }
}