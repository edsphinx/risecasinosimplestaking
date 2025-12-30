require("@nomiclabs/hardhat-waffle");
require("@nomiclabs/hardhat-etherscan");
require("dotenv").config();

module.exports = {
    solidity: {
        version: "0.5.16",
        settings: {
            optimizer: {
                enabled: true,
                runs: 200
            },
            evmVersion: "istanbul"
        }
    },
    networks: {
        hardhat: {},
        localhost: {
            url: "http://localhost:8545",
            accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : []
        },
        rise_testnet: {
            url: process.env.RPC_URL || "https://testnet.riselabs.xyz",
            accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
            chainId: 11155931
        }
    },
    etherscan: {
        apiKey: {
            rise_testnet: "no-api-key-needed" // Blockscout doesn't require API key
        },
        customChains: [
            {
                network: "rise_testnet",
                chainId: 11155931,
                urls: {
                    apiURL: "https://testnet.explorer.riselabs.xyz/api",
                    browserURL: "https://testnet.explorer.riselabs.xyz"
                }
            }
        ]
    },
    paths: {
        sources: "./src",
        tests: "./test",
        cache: "./cache_hardhat",
        artifacts: "./artifacts"
    }
};
