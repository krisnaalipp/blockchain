const IndoDragon = artifacts.require("IndoDragon");

module.exports = async function(deployer, network, accounts) {
    // Get the accounts dynamically
    const ownerAccount = accounts[0]; // Use the first account as the owner

    // Deploy the contract with the dynamic owner account
    await deployer.deploy(IndoDragon, ownerAccount);
};
