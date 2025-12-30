/**
 * @title Verify StakingRewards on Blockscout
 * @notice Verifies the StakingRewards contract source code on Rise Testnet Blockscout
 * @dev Run: STAKING_ADDRESS=0x... npx hardhat run scripts/verify.js --network rise_testnet
 */

const hre = require("hardhat");

async function main() {
    const stakingAddress = process.env.STAKING_ADDRESS;
    const rewardsToken = process.env.REWARDS_TOKEN;
    const stakingToken = process.env.STAKING_TOKEN;

    if (!stakingAddress) {
        throw new Error("STAKING_ADDRESS must be set in environment!");
    }

    console.log("--- Verifying StakingRewards on Blockscout ---");
    console.log("Contract Address:", stakingAddress);
    console.log("Explorer URL:", "https://explorer.testnet.riselabs.xyz");

    try {
        await hre.run("verify:verify", {
            address: stakingAddress,
            constructorArguments: [rewardsToken, stakingToken],
        });
        console.log("\n✅ Contract verified successfully!");
        console.log(`View at: https://testnet.explorer.riselabs.xyz/address/${stakingAddress}`);
    } catch (error) {
        if (error.message.includes("Already Verified")) {
            console.log("\n✅ Contract is already verified!");
        } else {
            console.error("\n❌ Verification failed:", error.message);

            // Provide manual verification instructions
            console.log("\n--- Manual Verification Instructions ---");
            console.log("1. Go to: https://testnet.explorer.riselabs.xyz/address/" + stakingAddress);
            console.log("2. Click 'Verify & Publish'");
            console.log("3. Select 'Via flattened source code'");
            console.log("4. Compiler: v0.5.16");
            console.log("5. Optimization: Yes, 200 runs");
            console.log("6. EVM Version: istanbul");
            console.log("7. Paste the flattened source code");
        }
    }
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
