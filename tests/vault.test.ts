import { YieldStreamClient } from '../src/client';
import { Keypair, Networks } from '@stellar/stellar-sdk';

describe('VaultModule Initialization', () => {
  it('should instantiate correctly and link to the YieldStreamClient', () => {
    const client = new YieldStreamClient({
      rpcUrl: 'https://soroban-testnet.stellar.org:443',
      networkPassphrase: Networks.TESTNET,
      contractId: 'C...'
    });

    expect(client.vault).toBeDefined();
    expect(client.analytics).toBeDefined();
  });
});