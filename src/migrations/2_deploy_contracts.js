// eslint-disable-next-line no-undef
const Voting = artifacts.require("Voting");

module.exports = async function (deployer) {
    // Deploy with default values for local development
    // Parameters: ballotOfficialName, proposal
    await deployer.deploy(Voting, "Test Admin", "Test Proposal");
};
