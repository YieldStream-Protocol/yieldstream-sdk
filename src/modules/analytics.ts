import { Contract, rpc } from '@stellar/stellar-sdk';
import { YieldStreamClient } from '../client';
import { parseSorobanResult } from '../utils/xdr-parser';
import { fromStroops } from '../utils/math-helpers';

export class AnalyticsModule {
private client: YieldStreamClient;

constructor(client: YieldStreamClient) {
    this.client = client;
  }

  /**
   * Fetches the Total Value Locked (TVL) in the vault (underlying asset balance).
   */
  public async getTVL(): Promise<string> {
    const contract = new Contract(this.client.contractId);
    const call = contract.call('get_tvl');

    // TODO: Create a helper method to fetch historical APY data from an off-chain indexer

    try {
      const result = await this.client.rpcServer.simulateTransaction({
        transaction: call as any
      } as any);

      if (rpc.Api.isSimulationSuccess(result) && result.result?.retval) {
         const rawStroops = parseSorobanResult(result.result.retval as any);
         return fromStroops(rawStroops);
      }
      return "0.0000000";
    } catch (error) {
       throw new Error("Failed to read TVL from the blockchain.");
    }
  }
}