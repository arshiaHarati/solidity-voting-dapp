const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("No double vote", function () {
  it("should not allow the same voter to register vote twice", async function () {
    const [owner, alice] = await ethers.getSigners();

    const BasicVoting = await ethers.getContractFactory("BasicVoting");
    const voting = await BasicVoting.deploy(["Alice","Bob","Charlie"]);
    await voting.waitForDeployment();

    await voting.connect(owner).addVoter(alice.address);
    await voting.connect(owner).setVotingTime(0, 600);

    const candidateId = 0;
    const salt1 = "salt-1";
    const hash1 = ethers.keccak256(
      ethers.solidityPacked(["uint256", "string"], [candidateId, salt1])
    );

    await voting.connect(alice).commitVote(hash1);
    await voting.connect(alice).revealVote(candidateId, salt1);

    const salt2 = "salt-2";
    const hash2 = ethers.keccak256(
      ethers.solidityPacked(["uint256", "string"], [candidateId, salt2])
    );

    await voting.connect(alice).commitVote(hash2);

    await expect(
      voting.connect(alice).revealVote(candidateId, salt2)
    ).to.be.revertedWith("Already voted");
  });
});
