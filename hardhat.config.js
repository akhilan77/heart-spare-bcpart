import { defineConfig } from "hardhat/config";
import hardhatEthers from "@nomicfoundation/hardhat-ethers";
import "dotenv/config";

export default defineConfig({
    solidity: "0.8.19",
    networks: {
        shardeum: {
            type: "http",
            url: process.env.RPC_URL,
            chainId: 8119,
            accounts: [process.env.PRIVATE_KEY]
        }
    },
    plugins: [hardhatEthers]
});
