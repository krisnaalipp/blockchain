const Brofish = artifacts.require("Brofish");

const chai = require("chai");
const BN = web3.utils.BN;
const chaiBN = require("chai-bn")(BN);
const { expect } = chai;

chai.use(chaiBN);

async function setupChai() {
    const chaiAsPromised = await import("chai-as-promised");
    chai.use(chaiAsPromised.default);
}

contract("Token test", async (accounts) => {
    before(async () => {
        await setupChai();
    });

    it("All tokens should be in my account", async () => {
        let brofishInstance = await Brofish.deployed();
        let totalSupply = await brofishInstance.totalSupply();
        let balance = await brofishInstance.balanceOf(accounts[0]);

        expect(balance).to.be.a.bignumber.equal(totalSupply);
    });

    it("Possible to send tokens between accounts", async () => {
        const sendTokens = new BN(1);
        let brofishInstance = await Brofish.deployed();
        let totalSupply = await brofishInstance.totalSupply();

        // Check initial balances
        expect(await brofishInstance.balanceOf(accounts[0])).to.be.a.bignumber.equal(totalSupply);

        // Transfer tokens and check results
        await expect(brofishInstance.transfer(accounts[1], sendTokens)).to.eventually.be.fulfilled;

        let newBalanceAccount0 = await brofishInstance.balanceOf(accounts[0]);
        let newBalanceAccount1 = await brofishInstance.balanceOf(accounts[1]);

        expect(newBalanceAccount0).to.be.a.bignumber.equal(totalSupply.sub(sendTokens));
        expect(newBalanceAccount1).to.be.a.bignumber.equal(sendTokens);
    });

    it("Should not send tokens more than available in total", async () => {
        let brofishInstance = await Brofish.deployed();
        let deployerBalance = await brofishInstance.balanceOf(accounts[0]);

        // Try sending more tokens than available
        await expect(brofishInstance.transfer(accounts[1], deployerBalance.add(new BN(1)))).to.eventually.be.rejectedWith("revert");

        // Verify that the balance remains unchanged
        let updatedBalance = await brofishInstance.balanceOf(accounts[0]);
        expect(updatedBalance).to.be.a.bignumber.equal(deployerBalance);
    });
});
