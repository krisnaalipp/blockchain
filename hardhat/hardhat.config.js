require("@nomicfoundation/hardhat-toolbox");

const fs = require("fs");
let private_key = fs.readFileSync(".sepolia").toString().trim();
let infuraProjectID = fs.readFileSync(".infura").toString().trim();

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  networks: {
    sepolia: {
      url: "https://sepolia.infura.io/v3/" + infuraProjectID,
      accounts: [private_key]
    },
  },
  etherscan: {
    apiKey: {
      sepolia: fs.readFileSync(".etherscan").toString().trim(),
    }
  },
  solidity: "0.8.24",
};