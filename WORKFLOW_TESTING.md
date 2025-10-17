# Ethereum Voting System - Workflow Testing Guide

This document provides a step-by-step guide for testing the complete workflow of the Ethereum Voting System, from setting up the environment to creating ballots, voting, and viewing results.

## Prerequisites

Before starting the testing process, ensure you have completed the following setup steps:

1. Set up Ganache (local blockchain) as described in `LOCAL_SETUP_GUIDE.md`
2. Configure MetaMask to connect to your local Ganache blockchain
3. Deploy the smart contracts using Truffle as described in `SMART_CONTRACT_DEPLOYMENT.md`
4. Start the React frontend application

## Complete Workflow Testing

### Step 1: Launch the Application

1. Start Ganache and ensure it's running
2. Open a terminal in the project directory
3. Start the React application:
   ```bash
   npm start
   ```
4. The application should open in your browser at http://localhost:3000
5. Ensure MetaMask is connected to your local Ganache network

### Step 2: Create a New Ballot

1. Navigate to the "Create" page using the navigation bar
2. Fill in the ballot details:
   - **Ballot Name**: Test Ballot
   - **Proposal**: Should we adopt this new feature?
3. Add choices:
   - Click "Add Choice"
   - Enter "Yes" as the first choice
   - Click "Add Choice" again
   - Enter "No" as the second choice
   - (Optional) Add more choices as needed
4. Click "Create Ballot"
5. MetaMask should prompt you to confirm the transaction
6. Confirm the transaction and wait for it to be mined
7. Note the contract address that appears after successful creation

**Expected Result**: A success message should appear with the contract address of the newly created ballot.

**Potential Issues**:
- If MetaMask doesn't prompt for confirmation, check that it's connected to the correct network
- If the transaction fails, check the gas settings in MetaMask

### Step 3: Load the Ballot

1. Navigate to the "Voting" page using the navigation bar
2. Enter the contract address from Step 2
3. Click "Load Ballot"

**Expected Result**: The ballot information should load, showing the ballot name, proposal, and tabs for Voters, Vote, and Results.

**Potential Issues**:
- If the ballot doesn't load, verify that you entered the correct contract address
- If you get an error, check the browser console for more details

### Step 4: Add Voters

1. On the "Voting" page with the ballot loaded, go to the "Voters" tab
2. Copy several addresses from your Ganache accounts
3. Enter an address in the input field
4. Click "Add Voter"
5. Confirm the transaction in MetaMask
6. Repeat for additional addresses

**Expected Result**: Each address should be added to the list of registered voters after the transaction is confirmed.

**Potential Issues**:
- Only the ballot creator (the account that deployed the contract) can add voters
- If you get an "Only Official" error, switch to the account that created the ballot

### Step 5: Start the Voting Process

1. On the "Voting" page, click the "Start Voting" button
2. Confirm the transaction in MetaMask

**Expected Result**: The ballot state should change to "Voting" and the "Start Voting" button should be replaced with an "End Voting" button.

**Potential Issues**:
- Only the ballot creator can start the voting process
- If the button is not visible, check that you're using the correct account

### Step 6: Cast Votes

1. Switch to a different MetaMask account (one that was added as a voter)
2. Navigate to the "Voting" page
3. Enter the ballot contract address
4. Click "Load Ballot"
5. Go to the "Vote" tab
6. Select a choice (e.g., "Yes")
7. Click "Vote"
8. Confirm the transaction in MetaMask
9. Repeat with different voter accounts, selecting different choices

**Expected Result**: Each vote should be recorded after the transaction is confirmed. A success message should appear.

**Potential Issues**:
- Only registered voters can vote
- Each voter can only vote once
- If the ballot state is not "Voting", votes cannot be cast

### Step 7: End the Voting Process

1. Switch back to the ballot creator account in MetaMask
2. Navigate to the "Voting" page
3. Enter the ballot contract address
4. Click "Load Ballot"
5. Click the "End Voting" button
6. Confirm the transaction in MetaMask

**Expected Result**: The ballot state should change to "Ended" and the "End Voting" button should disappear.

**Potential Issues**:
- Only the ballot creator can end the voting process
- If the button is not visible, check that you're using the correct account

### Step 8: View Results

1. Navigate to the "Voting" page
2. Enter the ballot contract address
3. Click "Load Ballot"
4. Go to the "Results" tab

**Expected Result**: The voting results should be displayed, showing the number of votes for each choice.

**Potential Issues**:
- Results are only available after voting has ended
- If no votes were cast, all choices should show zero votes

## Common Issues and Troubleshooting

### MetaMask Issues

1. **Transaction Pending**: If a transaction is stuck in pending state:
   - Open MetaMask
   - Click on the pending transaction
   - Click "Speed Up" to increase the gas price or "Cancel" to abort the transaction

2. **Nonce Error**: If you get a nonce error:
   - Open MetaMask
   - Go to Settings > Advanced
   - Click "Reset Account"

3. **Wrong Network**: If MetaMask is connected to the wrong network:
   - Open MetaMask
   - Click on the network dropdown at the top
   - Select your Ganache network (e.g., "Ganache Local")

### Contract Interaction Issues

1. **Contract Not Found**: If you get a "Contract not found" error:
   - Verify that the contract address is correct
   - Check that the contract was deployed successfully
   - Ensure you're connected to the correct network

2. **Only Official Error**: If you get an "Only Official" error:
   - Switch to the account that created the ballot
   - Check that you're using the correct MetaMask account

3. **Invalid State Error**: If you get an "Invalid State" error:
   - Check the current state of the ballot
   - Ensure you're performing actions in the correct sequence (create → add voters → start voting → vote → end voting → view results)

### Frontend Issues

1. **Page Not Loading**: If the application doesn't load:
   - Check the browser console for errors
   - Ensure the development server is running
   - Try clearing the browser cache and reloading

2. **UI Not Updating**: If the UI doesn't update after a transaction:
   - Refresh the page
   - Check the browser console for errors
   - Ensure the transaction was confirmed in MetaMask

## Performance Testing

### Testing with Multiple Voters

1. Add at least 5 different voter addresses
2. Cast votes from each address
3. Observe the transaction times and gas costs

### Testing with Multiple Choices

1. Create a new ballot with 5+ choices
2. Add voters and cast votes for different choices
3. Check that all choices are displayed correctly in the results

## Security Testing

### Testing Access Control

1. Try to add a voter from a non-official account
2. Try to start/end voting from a non-official account
3. Try to vote from an unregistered account
4. Try to vote twice from the same account

**Expected Result**: All these actions should fail with appropriate error messages.

## Conclusion

This testing guide covers the complete workflow of the Ethereum Voting System. By following these steps, you can verify that all components of the system are working correctly and identify any issues that need to be addressed.

If you encounter any issues not covered in this guide, please refer to the project documentation or seek assistance from the development team.