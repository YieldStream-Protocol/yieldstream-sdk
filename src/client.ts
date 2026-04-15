import { rpc, Keypair } from '@stellar/stellar-sdk';
import { VaultModule } from './modules/vault';
import { AnalyticsModule } from './modules/analytics';

export interface YieldStreamConfig {
rpcUrl: string;
networkPassphrase: string;
contractId: string;
keypair?: Keypair; // Optional: If not provided, client operates in read-only mode
}

export class YieldStreamClient {
public rpcServer: rpc.Server;
public contractId: string;
public networkPassphrase: string;
public keypair?: Keypair;

public vault: VaultModule;
public analytics: AnalyticsModule;

constructor(config: YieldStreamConfig) {
    this.rpcServer = new rpc.Server(config.rpcUrl);
    this.contractId = config.contractId;
    this.networkPassphrase = config.networkPassphrase;

    // TODO: Add support for browser-based wallet providers (Freighter/Albedo)
    this.keypair = config.keypair;

    this.vault = new VaultModule(this);
    this.analytics = new AnalyticsModule(this);
  }

  public requireSigner(): Keypair {
    if (!this.keypair) {
      throw new Error("Write operations require a Keypair to be configured on the YieldStreamClient.");
    }
    return this.keypair;
  }
}