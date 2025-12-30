#!/bin/bash
# Deploy StakingRewards to Rise Testnet
# Usage: ./deploy.sh

set -e

# Load environment variables
if [ -f .env ]; then
    source .env
fi

# Check required variables
if [ -z "$PRIVATE_KEY" ]; then
    echo "Error: PRIVATE_KEY not set"
    exit 1
fi

if [ -z "$REWARDS_TOKEN" ]; then
    echo "Error: REWARDS_TOKEN not set"
    exit 1
fi

if [ -z "$STAKING_TOKEN" ]; then
    echo "Error: STAKING_TOKEN not set"
    exit 1
fi

RPC_URL=${RPC_URL:-"https://testnet.riselabs.xyz"}

echo "Deploying StakingRewards..."
echo "RPC: $RPC_URL"
echo "Rewards Token: $REWARDS_TOKEN"
echo "Staking Token: $STAKING_TOKEN"

# Deploy using forge create
forge create \
    --rpc-url "$RPC_URL" \
    --private-key "$PRIVATE_KEY" \
    --constructor-args "$REWARDS_TOKEN" "$STAKING_TOKEN" \
    src/StakingRewards.sol:StakingRewards

echo "Deployment complete!"
