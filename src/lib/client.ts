
import { createPublicClient, http } from 'viem';
import { monadTestnet } from '@/lib/wagmi';

export const publicClient = createPublicClient({
  chain: monadTestnet as any,
  transport: http(),
});
