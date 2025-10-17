# Smart Contract Deployment Guide

## Overview

This guide provides detailed instructions for deploying the Voting System smart contracts to different environments, including local development, test networks, and mainnet.

## Contract Architecture

The Voting System consists of the following smart contracts:

- **Voting.sol**: The main contract that handles ballot creation, voter registration, voting, and results tabulation.
- **Migrations.sol**: A standard Truffle contract that handles migration history.

## Prerequisites

- Truffle framework installed (`npm install -g truffle`)
- A running blockchain (Ganache for local development)
- MetaMask or another wallet provider configured
- Sufficient ETH for gas fees (on testnet or mainnet)

## Local Deployment (Development)

### Step 1: Configure Truffle

The `truffle-config.js` file has been configured for local development with Ganache. Make sure the host and port match your Ganache instance:

```javascript
development: {
  host: "127.0.0.1",    // Localhost (default: none)
  port: 7545,           // Standard Ganache port (default: none)
  network_id: "*",      // Any network (default: none)
},
```

### Step 2: Compile Contracts

Compile the smart contracts to generate the necessary artifacts:

```bash
truffle compile
```

This will create compiled contract artifacts in the `build/contracts` directory.

### Step 3: Deploy Contracts

Deploy the contracts to your local Ganache blockchain:

```bash
truffle migrate --reset
```

The `--reset` flag ensures a clean deployment by running all migrations from the beginning.

### Step 4: Verify Deployment

1. Check the Ganache UI to confirm that the contracts were deployed successfully
2. Note the contract addresses for future reference
3. You can also verify deployment through the Truffle console:

```bash
truffle console
```

Then within the console:

```javascript
let instance = await Voting.deployed()
instance.address  // Should return the contract address
```

## Testnet Deployment

### Step 1: Configure Environment

Create a `.env` file in the project root with your wallet mnemonic and Infura project ID:

```
MNEMONIC="your twelve word mnemonic here"
INFURA_PROJECT_ID="your infura project id here"
```

### Step 2: Update Truffle Configuration

Add the testnet configuration to `truffle-config.js`:

```javascript
const HDWalletProvider = require('@truffle/hdwallet-provider');
require('dotenv').config();

const mnemonic = process.env.MNEMONIC;
const infuraProjectId = process.env.INFURA_PROJECT_ID;

module.exports = {
  // ... existing config ...
  
  networks: {
    // ... existing networks ...
    
    sepolia: {
      provider: () => new HDWalletProvider(
        mnemonic, 
        `https://sepolia.infura.io/v3/${infuraProjectId}`
      ),
      network_id: 11155111,  // Sepolia's network id
      gas: 5500000,
      confirmations: 2,
      timeoutBlocks: 200,
      skipDryRun: true
    },
    
    goerli: {
      provider: () => new HDWalletProvider(
        mnemonic, 
        `https://goerli.infura.io/v3/${infuraProjectId}`
      ),
      network_id: 5,
      gas: 5500000,
      confirmations: 2,
      timeoutBlocks: 200,
      skipDryRun: true
    },
  },
  
  // ... rest of config ...
};
```

### Step 3: Install Dependencies

```bash
npm install @truffle/hdwallet-provider dotenv
```

### Step 4: Deploy to Testnet

```bash
truffle migrate --network sepolia
```

Replace `sepolia` with your desired testnet (e.g., `goerli`).

### Step 5: Verify Contract on Etherscan (Optional)

1. Install the Truffle plugin for Etherscan verification:

```bash
npm install truffle-plugin-verify
```

2. Add the plugin to `truffle-config.js`:

```javascript
plugins: [
  'truffle-plugin-verify'
],
api_keys: {
  etherscan: 'YOUR_ETHERSCAN_API_KEY'
}
```

3. Verify the contract:

```bash
truffle run verify Voting --network sepolia
```

## Mainnet Deployment

### Step 1: Configure for Mainnet

Add the mainnet configuration to `truffle-config.js`:

```javascript
mainnet: {
  provider: () => new HDWalletProvider(
    mnemonic, 
    `https://mainnet.infura.io/v3/${infuraProjectId}`
  ),
  network_id: 1,
  gas: 5500000,
  gasPrice: 50000000000,  // 50 gwei
  confirmations: 2,
  timeoutBlocks: 200,
  skipDryRun: true
}
```

### Step 2: Deploy to Mainnet

**IMPORTANT**: Mainnet deployments involve real ETH. Double-check all configurations before proceeding.

```bash
truffle migrate --network mainnet
```

## Customizing the Deployment

### Modifying the Migration Script

The default migration script (`2_deploy_contracts.js`) deploys the Voting contract with default parameters. You can customize this script to deploy with specific parameters:

```javascript
const Voting = artifacts.require("Voting");

module.exports = function(deployer) {
  // Deploy with custom parameters
  // Parameters: (string memory _ballotOfficialName, string memory _proposal)
  deployer.deploy(Voting, "Official Name", "Proposal Description");
};
```

### Creating Multiple Ballots

To create multiple ballots, you can either:

1. Deploy multiple instances of the Voting contract through migrations
2. Use the frontend application to create new ballots after deployment

## Interacting with Deployed Contracts

### Using Truffle Console

```bash
truffle console --network development
```

Then within the console:

```javascript
// Get the deployed contract instance
let voting = await Voting.deployed()

// Get ballot information
let info = await voting.getBallotInfo()
console.log(info)

// Add a choice
await voting.addChoice("Choice 1")

// Add a voter
await voting.addVoter("0x123...")

// Start voting
await voting.startVoting()
```

### Using Web3.js in Your Application

The frontend application already includes code to interact with the deployed contracts. The key components are:

1. Initializing Web3 and connecting to the blockchain
2. Loading the contract ABI from the build artifacts
3. Creating a contract instance using the ABI and address
4. Calling contract methods

## Troubleshooting

### Common Deployment Issues

1. **Out of Gas**: Increase the gas limit in your Truffle configuration
2. **Nonce too low**: Reset your account in MetaMask
3. **Contract creation timeout**: Increase `timeoutBlocks` in your network configuration
4. **Invalid address**: Ensure your mnemonic is correct and has funds

### Verifying Contract State

You can verify the state of your contract using the Truffle console:

```javascript
// Check the current state
let state = await voting.state()
console.log(state.toString())  // 0 = Created, 1 = Voting, 2 = Ended

// Check registered voters
let isVoter = await voting.voters("0x123...")
console.log(isVoter)  // true or false

// Check choices
let choiceCount = await voting.getChoiceCount()
console.log(choiceCount.toString())
```

## Security Considerations

1. **Private Keys**: Never commit private keys or mnemonics to your repository
2. **Gas Costs**: Be aware of gas costs, especially on mainnet
3. **Contract Verification**: Always verify your contracts on Etherscan for transparency
4. **Testing**: Thoroughly test on testnets before mainnet deployment
5. **Auditing**: Consider a security audit for production deployments

## Conclusion

This guide covers the basics of deploying and interacting with the Voting System smart contracts. For more advanced usage, refer to the Truffle and Web3.js documentation.