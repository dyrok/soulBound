
import { defaultWagmiConfig } from '@web3modal/wagmi/react';
import type { Chain } from 'viem';

// 1. Get projectId
const projectId = '21719c1800edd6bf424883680ab08f76';

// 2. Configure Monad Testnet (app exposes only Monad)
// Use NEXT_PUBLIC_ env vars so the frontend can read them at runtime/build.
const MONAD_RPC_URL = process.env.NEXT_PUBLIC_MONAD_RPC_URL || process.env.NEXT_PUBLIC_MONAD_RPC || 'https://testnet-rpc.monad.xyz/';
const MONAD_CHAIN_ID = Number(process.env.NEXT_PUBLIC_MONAD_CHAIN_ID || process.env.NEXT_PUBLIC_CHAIN_ID || 560048);
const MONAD_BLOCK_EXPLORER = process.env.NEXT_PUBLIC_MONAD_BLOCK_EXPLORER || '';

export const monadTestnet = {
  id: MONAD_CHAIN_ID,
  name: 'Monad Testnet',
  nativeCurrency: { name: 'ETH', symbol: 'ETH', decimals: 18 },
  rpcUrls: {
    default: { http: [MONAD_RPC_URL] },
  },
  blockExplorers: MONAD_BLOCK_EXPLORER
    ? { default: { name: 'Monad Explorer', url: MONAD_BLOCK_EXPLORER } }
    : undefined,
  testnet: true,
} as unknown as Chain;

// 3. Create wagmiConfig
const metadata = {
  name: 'Soulbound Degree DApp',
  description: 'Soulbound Degree NFT DApp',
  url: 'https://soulbounddegree.com',
  icons: ['https://avatars.githubusercontent.com/u/37784886']
};

// `defaultWagmiConfig` expects the chains to be the typed `Chain[]` from wagmi.
// Our minimal chain object may not match the full `Chain` type explicitly, so
// cast to `any` to avoid type errors while keeping runtime behavior.
export const chains = [monadTestnet] as unknown as readonly [Chain, ...Chain[]];
export const wagmiConfig = defaultWagmiConfig({ chains, projectId, metadata });
