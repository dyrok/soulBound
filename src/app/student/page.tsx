"use client";

import { useAccount } from "wagmi";
import { watchContractEvent } from "wagmi/actions";
import { SoulboundDegreeABI } from "@/lib/SoulboundDegreeABI";
import { useEffect, useState } from "react";
import { DegreeCard } from "@/components/DegreeCard";
import Link from "next/link";
import { wagmiConfig } from "@/lib/wagmi";
import { getLogsInChunks } from "@/lib/logs";
import { parseAbiItem } from "viem";
import { Navbar } from "@/components/Navbar";

export default function Student() {
  const { address, isConnected } = useAccount();
  const [tokenIds, setTokenIds] = useState<bigint[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    async function fetchPastEvents() {
      if (isConnected && address) {
        const logs = await getLogsInChunks({
          address: "0x1c44bDfd995Ece980f15adEbA370808Cd261adea", // Replace with your contract address
          event: parseAbiItem('event DegreeIssued(uint256 indexed tokenId, address indexed to, string metadataURI)'),
          args: {
            to: address,
          },
        });
        const pastTokenIds = logs.map((log: any) => log.args.tokenId);
        setTokenIds(pastTokenIds.filter(t => t !== undefined) as bigint[]);
      }
    }

    if (isClient) {
      fetchPastEvents();
    }

    const unwatch = watchContractEvent(wagmiConfig, {
      address: "0x1c44bDfd995Ece980f15adEbA370808Cd261adea", // Replace with your contract address
      abi: SoulboundDegreeABI,
      eventName: "DegreeIssued",
      onLogs: (logs: any) => {
        const userTokens = logs
          .filter((log: any) => log.args.to === address)
          .map((log: any) => log.args.tokenId);
        setTokenIds((prev) => [...prev, ...userTokens]);
      },
    });

    return () => unwatch();
  }, [isConnected, address, isClient]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <main className="flex-1 flex flex-col items-center p-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">Your Degrees</h1>
          <p className="text-gray-500 mb-8">Here are the soulbound degree NFTs you own.</p>
        </div>
        {isClient && isConnected ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {tokenIds.length > 0 ? (
              [...new Set(tokenIds)].map((tokenId) => <DegreeCard key={tokenId.toString()} tokenId={tokenId} />)
            ) : (
              <p>No degrees found.</p>
            )}
          </div>
        ) : (
          <p>Please connect your wallet to view your degrees.</p>
        )}
      </main>
    </div>
  );
}