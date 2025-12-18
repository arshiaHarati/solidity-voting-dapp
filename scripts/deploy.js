const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const candidates = ["Alice", "Bob", "Charlie"];

  const BasicVoting = await hre.ethers.getContractFactory("BasicVoting");
  const voting = await BasicVoting.deploy(candidates);
  await voting.waitForDeployment();

  const address = await voting.getAddress();
  console.log("BasicVoting deployed to:", address);

  const artifact = await hre.artifacts.readArtifact("BasicVoting");

  const deployed = {
    network: "localhost",
    chainId: 31337,
    BasicVoting: {
      address,
      abi: artifact.abi,
    },
  };

  const outDir = path.join(__dirname, "..", "frontend", "src");
  const outFile = path.join(outDir, "deployed.json");

  fs.mkdirSync(outDir, { recursive: true });

  fs.writeFileSync(outFile, JSON.stringify(deployed, null, 2));
  console.log("Saved:", outFile);
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
