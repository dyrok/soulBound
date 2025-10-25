
"use client";

import { useReadContract } from "wagmi";
import { SoulboundDegreeABI } from "@/lib/SoulboundDegreeABI";
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface DegreeMetadata {
  name: string;
  description: string;
  image: string;
  attributes: {
    trait_type: string;
    value: string;
  }[];
}

export function DegreeCard({ tokenId }: { tokenId: bigint }) {
  const [metadata, setMetadata] = useState<DegreeMetadata | null>(null);
  const { data: tokenURI, isLoading: isTokenURILoading } = useReadContract({
    address: "0x1c44bDfd995Ece980f15adEbA370808Cd261adea", // Replace with your contract address
    abi: SoulboundDegreeABI,
    functionName: "tokenURI",
    args: [tokenId],
  });

  useEffect(() => {
    if (tokenURI) {
      const fetchMetadata = async () => {
        try {
          const response = await fetch((tokenURI as string).replace("ipfs://", "https://gateway.pinata.cloud/ipfs/"));
          const data = await response.json();
          setMetadata(data);
        } catch (error) {
          console.error("Failed to fetch metadata:", error);
        }
      };
      fetchMetadata();
    }
  }, [tokenURI]);

  if (isTokenURILoading) {
    return <div>Loading degree...</div>;
  }

  if (!metadata) {
    return <div>Error loading metadata.</div>;
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>{metadata.name}</CardTitle>
        <CardDescription>{metadata.description}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <img src={metadata.image} alt={metadata.name} className="rounded-lg" />
        <div className="grid gap-2">
          {metadata.attributes.map((attr, index) => (
            <div key={index} className="flex justify-between">
              <span className="font-semibold">{attr.trait_type}:</span>
              <span>{attr.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
