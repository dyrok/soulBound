
"use client";

import { createWeb3Modal } from '@web3modal/wagmi/react';
import { WagmiProvider } from 'wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { wagmiConfig, chains } from '@/lib/wagmi';
import { ThemeProvider } from 'next-themes';
// Removed useEffect and reconnect import

// 1. Get projectId
const projectId = '21719c1800edd6bf424883680ab08f76';

// 2. Create modal
createWeb3Modal({ wagmiConfig, projectId, chains });

const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  // Removed useEffect for reconnect

  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
