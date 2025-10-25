
import { publicClient } from "@/lib/client";
import type { Log } from "viem";

const MAX_BLOCK_RANGE = 50000; // number of blocks per chunk

type GetLogsParams = Partial<Parameters<typeof publicClient.getLogs>[0]>;

export async function getLogsInChunks(args: GetLogsParams): Promise<Log[]> {
  const latestBlock = Number(await publicClient.getBlockNumber());
  let allLogs: Log[] = [];

  for (let fromBlock = 0; fromBlock <= latestBlock; fromBlock += MAX_BLOCK_RANGE) {
    const toBlock = fromBlock + MAX_BLOCK_RANGE - 1 < latestBlock ? fromBlock + MAX_BLOCK_RANGE - 1 : latestBlock;
    try {
      const params = {
        ...(args as Record<string, unknown>),
        fromBlock: BigInt(fromBlock),
        toBlock: BigInt(toBlock),
      } as unknown as Parameters<typeof publicClient.getLogs>[0];

      const logs = await publicClient.getLogs(params);
      allLogs = [...allLogs, ...logs];
    } catch (error) {
      console.error(`Failed to fetch logs from block ${fromBlock} to ${toBlock}:`, error);
      // Decide if you want to stop or continue on error
    }
  }

  return allLogs;
}
