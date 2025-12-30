/**
 * @title Deploy StakingRewards
 * @notice Deploy StakingRewards contract to Rise Testnet
 * @dev Run: npx hardhat run scripts/deploy.js --network rise_testnet
 */

const hre = require("hardhat");

async function main() {
    const [deployer] = await hre.ethers.getSigners();

    console.log("Deploying StakingRewards with account:", deployer.address);
    console.log("Account balance:", (await deployer.getBalance()).toString());

    // Get token addresses from environment or use defaults
    const rewardsToken = process.env.REWARDS_TOKEN;
    const stakingToken = process.env.STAKING_TOKEN;

    if (!rewardsToken || !stakingToken) {
        throw new Error("REWARDS_TOKEN and STAKING_TOKEN must be set in environment!");
    }

    console.log("\n--- Deploying StakingRewards ---");
    console.log("Rewards Token:", rewardsToken);
    console.log("Staking Token:", stakingToken);

    const StakingRewards = await hre.ethers.getContractFactory("StakingRewards");
    const stakingRewards = await StakingRewards.deploy(rewardsToken, stakingToken);
    await stakingRewards.deployed();

    console.log("\n✅ StakingRewards deployed to:", stakingRewards.address);

    // Save deployment info
    const deploymentInfo = {
        network: hre.network.name,
        stakingRewards: stakingRewards.address,
        rewardsToken: rewardsToken,
        stakingToken: stakingToken,
        deployer: deployer.address,
        timestamp: new Date().toISOString()
    };

    console.log("\n--- Deployment Info ---");
    console.log(JSON.stringify(deploymentInfo, null, 2));

    // Write to file
    const fs = require("fs");
    fs.writeFileSync(
        `deployment-staking-${hre.network.name}.json`,
        JSON.stringify(deploymentInfo, null, 2)
    );
    console.log(`\nDeployment info saved to deployment-staking-${hre.network.name}.json`);

    // Print verification command
    console.log("\n--- To verify on Blockscout ---");
    console.log(`STAKING_ADDRESS=${stakingRewards.address} npx hardhat run scripts/verify.js --network rise_testnet`);
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
