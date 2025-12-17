const hre = require("hardhat");

async function main() {
    const mode = process.env.MODE || "basic"; 

    const candidates = ["Alice", "Bob", "Charlie"];

    if (mode === "basic") {
        const BasicVoting = await hre.ethers.getContractFactory("BasicVoting");
        const voting = await BasicVoting.deploy(candidates);
        await voting.waitForDeployment();

        console.log("MODE: basic");
        console.log("BasicVoting deployed to:", await voting.getAddress());
        console.log("Candidates:", candidates);
        return;
    }

    if (mode === "token") {
        const initialSupply = hre.ethers.parseUnits("1000000", 18);

        const VoterToken = await hre.ethers.getContractFactory("VoterToken");
        const token = await VoterToken.deploy(initialSupply);
        await token.waitForDeployment();

        const tokenAddress = await token.getAddress();
        console.log("VoterToken deployed to:", tokenAddress);

        const TokenVoting = await hre.ethers.getContractFactory("TokenVoting");
        const voting = await TokenVoting.deploy(tokenAddress, candidates);
        await voting.waitForDeployment();

        console.log("MODE: token");
        console.log("TokenVoting deployed to:", await voting.getAddress());
        console.log("Candidates:", candidates);
        return;
    }

    throw new Error(`Unknown MODE: ${mode}`);
}

main().catch((e) => {
    console.error(e);
    process.exitCode = 1;
});
