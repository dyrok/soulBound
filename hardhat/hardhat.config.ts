import { HardhatUserConfig } from "hardhat/config";
import "@nomiclabs/hardhat-waffle";
import "dotenv/config";

const PRIVATE_KEY = process.env.PRIVATE_KEY;

if (!PRIVATE_KEY) {
  throw new Error("PRIVATE_KEY must be set in .env file");
}

// Optional RPC URL for the Monad network. Set MONAD_RPC_URL in your .env if you want to use it.
const MONAD_RPC_URL = process.env.MONAD_RPC_URL;
if (!MONAD_RPC_URL) {
  console.warn("MONAD_RPC_URL not set in .env. The 'monad' network will be unavailable until set.");
}

const config: HardhatUserConfig = {
  solidity: "0.8.24",
  networks: {
    hoodi: {
      url: "https://ethereum-hoodi-rpc.publicnode.com",
      accounts: [PRIVATE_KEY],
    },
    // Monad network (optional). Requires MONAD_RPC_URL in environment to be usable.
    monad: {
      url: MONAD_RPC_URL || "",
      accounts: [PRIVATE_KEY],
    },
  },
  
};

export default config;