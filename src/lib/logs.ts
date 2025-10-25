
import { publicClient } from "@/lib/client";
import { Log, parseAbiItem } from "viem";

const MAX_BLOCK_RANGE = 50000n;

export async function getLogsInChunks(args: {
  address: `0x${string}`;
  event: any;
  args: any;
}): Promise<Log[]> {
  const latestBlock = await publicClient.getBlockNumber();
  let allLogs: Log[] = [];

  for (let fromBlock = 0n; fromBlock <= latestBlock; fromBlock += MAX_BLOCK_RANGE) {
    const toBlock = fromBlock + MAX_BLOCK_RANGE - 1n < latestBlock ? fromBlock + MAX_BLOCK_RANGE - 1n : latestBlock;
    try {
      const logs = await publicClient.getLogs({
        ...args,
        fromBlock,
        toBlock,
      });
      allLogs = [...allLogs, ...logs];
    } catch (error) {
      console.error(`Failed to fetch logs from block ${fromBlock} to ${toBlock}:`, error);
      // Decide if you want to stop or continue on error
    }
  }

  return allLogs;
}
