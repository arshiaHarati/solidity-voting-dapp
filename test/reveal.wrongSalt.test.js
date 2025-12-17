const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Reveal fails with wrong salt", function () {
  it("should revert if revealed salt doesn't match committed hash", async function () {
    const [owner, alice] = await ethers.getSigners();

    const BasicVoting = await ethers.getContractFactory("BasicVoting");
    const voting = await BasicVoting.deploy(["Alice", "Bob", "Charlie"]);
    await voting.waitForDeployment();

    await voting.connect(owner).addVoter(alice.address);
    await voting.connect(owner).setVotingTime(0, 600); 

    const candidateId = 1;
    const correctSalt = "correct-salt";
    const wrongSalt = "wrong-salt";

    const commitHash = ethers.keccak256(
      ethers.solidityPacked(["uint256", "string"], [candidateId, correctSalt])
    );

    await voting.connect(alice).commitVote(commitHash);

    await expect(
      voting.connect(alice).revealVote(candidateId, wrongSalt)
    ).to.be.revertedWith("Invalid vote");
  });
});
