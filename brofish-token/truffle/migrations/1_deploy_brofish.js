const Brofish = artifacts.require("Brofish");

module.exports = function (deployer, network, accounts) {
  deployer.deploy(Brofish, accounts[0]);
};
