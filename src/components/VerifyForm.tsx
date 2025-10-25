"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { DegreeCard } from "@/components/DegreeCard";
import { getLogsInChunks } from "@/lib/logs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { isAddress, parseAbiItem } from "viem";

export function VerifyForm() {
  const [results, setResults] = useState<bigint[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    setResults([]);

    const formData = new FormData(event.currentTarget);
    const query = formData.get("query") as string;

    if (isAddress(query)) {
      // Search by address
      const logs = await getLogsInChunks({
        address: "0x1c44bDfd995Ece980f15adEbA370808Cd261adea", // Replace with your contract address
        event: parseAbiItem('event DegreeIssued(uint256 indexed tokenId, address indexed to, string metadataURI)'),
        args: {
          to: query,
        },
      });
      const pastTokenIds = logs.map((log: any) => log.args.tokenId);
      setResults(pastTokenIds.filter(t => t !== undefined) as bigint[]);
    } else {
      // Search by token ID
      const tokenId = BigInt(query);
      setResults([tokenId]);
    }

    setIsLoading(false);
  };

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Verify a Degree</CardTitle>
        <CardDescription>Enter a student's wallet address or a degree's token ID to verify its authenticity.</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent>
          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="query">Student Address or Token ID</Label>
            <Input id="query" name="query" placeholder="0x... or 123" required />
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Verifying..." : "Verify"}
          </Button>
        </CardFooter>
      </form>

      {error && <div className="p-4 text-red-500">{error}</div>}

      {results.length > 0 && (
        <div className="p-4 grid gap-4 md:grid-cols-2">
          {results.map((tokenId) => (
            <DegreeCard key={tokenId.toString()} tokenId={tokenId} />
          ))}
        </div>
      )}
    </Card>
  );
}