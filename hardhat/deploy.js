
(async () => {
    try {
        const Indodragon = await hre.ethers.getContractFactory("IndoDragon");

        const indodragonInstance = await Indodragon.deploy('0x055B183148A305CD2a67BeAe7F14D819B022663D');
        console.log('Deploying IndoDragon contract...');

        const address = await indodragonInstance.getAddress();
        console.log(`Deployed Contract at ${address}`);
    } catch (error) {
        console.error(error);
        process.exitCode = 1;
    }
})();
