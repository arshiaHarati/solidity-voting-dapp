const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Reveal requires commit", function () {
  it("should revert if voter tries to reveal without committing", async function () {
    const [owner, alice] = await ethers.getSigners();

    const BasicVoting = await ethers.getContractFactory("BasicVoting");
    const voting = await BasicVoting.deploy(["Alice","Bob","Charlie"]);
    await voting.waitForDeployment();

    await voting.connect(owner).addVoter(alice.address);
    await voting.connect(owner).setVotingTime(0, 600); 

    await expect(
      voting.connect(alice).revealVote(0, "my-salt")
    ).to.be.revertedWith("You have not committed a vote.");
  });
});
