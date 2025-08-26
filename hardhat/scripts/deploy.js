const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  // Get the contract factory
  const IndoDragon = await hre.ethers.getContractFactory("IndoDragon");

  // Deploy the contract
  const indodragonInstance = await IndoDragon.deploy(deployer.address);

  console.log(`IndoDragon deployed to: ${indodragonInstance.target}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
