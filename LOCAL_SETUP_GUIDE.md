# Ethereum Voting System - Local Development Setup Guide

## Prerequisites

- [Node.js](https://nodejs.org/) (v12.0.0 or higher)
- [npm](https://www.npmjs.com/) (v6.0.0 or higher)
- [Git](https://git-scm.com/) (optional, for cloning the repository)

## Project Setup

1. Clone or download the repository
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

## Setting Up Local Blockchain Environment (Ganache)

### Step 1: Install Ganache

1. Download Ganache from the [official website](https://trufflesuite.com/ganache/)
2. Install and launch Ganache

### Step 2: Create a Workspace

1. Click on "New Workspace" (Ethereum)
2. Name your workspace (e.g., "Voting System")
3. In the "Accounts & Keys" section:
   - Make sure the mnemonic is saved for later use with MetaMask
   - Default account balance should be sufficient (100 ETH)
   - Number of accounts: 10 (default)
4. In the "Chain" section:
   - Set Gas Limit to 6721975 (default)
   - Set Gas Price to 20000000000 (default)
   - Network ID: 5777 (default)
5. In the "Advanced" section:
   - Port Number: 7545 (make sure this matches the port in truffle-config.js)
6. Click "Save Workspace"

## Configuring MetaMask

### Step 1: Install MetaMask

1. Install the [MetaMask extension](https://metamask.io/download.html) for your browser
2. Create a new wallet or import an existing one

### Step 2: Connect MetaMask to Ganache

1. Open MetaMask and click on the network dropdown at the top
2. Select "Add Network" or "Custom RPC"
3. Fill in the network details:
   - Network Name: Ganache Local
   - New RPC URL: http://127.0.0.1:7545
   - Chain ID: 1337 (or 5777 if specified in Ganache)
   - Currency Symbol: ETH
4. Click "Save"

### Step 3: Import Ganache Accounts to MetaMask (Optional)

1. In Ganache, click on the key icon next to any account to view its private key
2. In MetaMask, click on your account icon in the top-right corner
3. Select "Import Account"
4. Paste the private key from Ganache and click "Import"
5. Repeat for any additional accounts you want to use for testing

Alternatively, you can import using the mnemonic phrase:
1. In MetaMask, click on your account icon
2. Select "Create Account" or "Import Account"
3. Choose "Import using Secret Recovery Phrase"
4. Enter the mnemonic phrase from Ganache

## Deploying Smart Contracts

1. Make sure Ganache is running
2. Open a terminal in the project directory
3. Compile the contracts:

```bash
truffle compile
```

4. Deploy the contracts to the local blockchain:

```bash
truffle migrate --reset
```

This will deploy the contracts to your local Ganache blockchain. The `--reset` flag ensures a clean deployment.

## Running the Frontend Application

1. Start the development server:

```bash
npm start
```

2. Open your browser and navigate to [http://localhost:3000](http://localhost:3000)
3. Make sure MetaMask is connected to your Ganache network

## Testing the Complete Workflow

### Creating a Ballot

1. Navigate to the "Create" page
2. Fill in the ballot details:
   - Ballot Name
   - Proposal
   - Add choices (at least two)
3. Click "Create Ballot"
4. Confirm the transaction in MetaMask
5. Wait for the transaction to be mined

### Adding Voters

1. Navigate to the "Voting" page
2. Enter the contract address of your deployed ballot
3. Click "Load Ballot"
4. Go to the "Voters" tab
5. Add voter addresses (use addresses from your Ganache accounts)
6. Click "Add Voter" for each address
7. Confirm each transaction in MetaMask

### Voting

1. Switch to a different MetaMask account (one that was added as a voter)
2. Navigate to the "Voting" page
3. Enter the contract address of your deployed ballot
4. Click "Load Ballot"
5. Go to the "Vote" tab
6. Select a choice and click "Vote"
7. Confirm the transaction in MetaMask

### Viewing Results

1. Navigate to the "Voting" page
2. Enter the contract address of your deployed ballot
3. Click "Load Ballot"
4. Go to the "Results" tab to see the voting results

## Common Issues and Troubleshooting

### MetaMask Connection Issues

- **Problem**: MetaMask shows "No connection to blockchain host"
  - **Solution**: Make sure Ganache is running and check that the RPC URL in MetaMask matches Ganache's settings

- **Problem**: Transactions pending indefinitely
  - **Solution**: Reset your MetaMask account (Settings > Advanced > Reset Account)

### Contract Deployment Issues

- **Problem**: Deployment fails with "Error: Exceeds block gas limit"
  - **Solution**: Increase the gas limit in Ganache settings

- **Problem**: Deployment fails with "Error: insufficient funds"
  - **Solution**: Make sure your MetaMask account has enough ETH for deployment

### Application Issues

- **Problem**: "No web3 detected" error
  - **Solution**: Make sure MetaMask is installed and connected to the correct network

- **Problem**: "Contract not found" when loading a ballot
  - **Solution**: Verify that you're using the correct contract address and that the contract was deployed successfully

## Additional Resources

- [Truffle Documentation](https://trufflesuite.com/docs/truffle/)
- [Ganache Documentation](https://trufflesuite.com/docs/ganache/)
- [MetaMask Documentation](https://docs.metamask.io/)
- [Web3.js Documentation](https://web3js.readthedocs.io/)

## Notes

- This is a development setup and should not be used for production
- The smart contracts have not been audited for security vulnerabilities
- Always use a secure and private network for production deployments