const { expect } = require("chai");
const hre = require("hardhat");

describe("Indodragon", function () {
    it("is possible to mint token", async () => {
        const Indodragon = await hre.ethers.getContractFactory("IndoDragon");
        const [owner, otherAccount, notTheNFTOwner] = await hre.ethers.getSigners();
        const indodragonInstance = await Indodragon.deploy(owner.address);
        await indodragonInstance.safeMint(otherAccount.address, "ipfs/QmPeRvbQnQu16WfWEa4gBosbajGNUL3TM96zTfufjmVLbQ");
        expect(await indodragonInstance.ownerOf(0)).to.equal(otherAccount.address);
    })
    it("fails ", async () => {
        const Indodragon = await hre.ethers.getContractFactory("IndoDragon");
        const [owner, otherAccount, notTheNFTOwner] = await hre.ethers.getSigners();
        const indodragonInstance = await Indodragon.deploy(owner.address);
        await indodragonInstance.safeMint(otherAccount.address, "ipfs/QmPeRvbQnQu16WfWEa4gBosbajGNUL3TM96zTfufjmVLbQ");
        expect(await indodragonInstance.ownerOf(0)).to.equal(otherAccount.address);
    })
})