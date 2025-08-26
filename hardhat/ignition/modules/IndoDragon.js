const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

module.exports = buildModule("IndoDragonModule", (m) => {
  const initialOwner = m.getParameter("initialOwner", "0x055B183148A305CD2a67BeAe7F14D819B022663D");

  const indoDragon = m.contract("IndoDragon", [initialOwner]);

  return { indoDragon };
});
