
import { createPublicClient, http } from 'viem';
import type { Chain } from 'viem';
import { monadTestnet } from '@/lib/wagmi';

export const publicClient = createPublicClient({
  chain: monadTestnet as unknown as Chain,
  transport: http(),
});
