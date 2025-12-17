const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("endVote blocks reveal", function () {
  it("should revert reveal after owner ends the vote", async function () {
    const [owner, alice] = await ethers.getSigners();

    const BasicVoting = await ethers.getContractFactory("BasicVoting");
    const voting = await BasicVoting.deploy(["Alice","Bob","Charlie"]);
    await voting.waitForDeployment();

    await voting.connect(owner).addVoter(alice.address);
    await voting.connect(owner).setVotingTime(0, 600);

    const candidateId = 1;
    const salt = "salt";
    const hash = ethers.keccak256(
      ethers.solidityPacked(["uint256", "string"], [candidateId, salt])
    );

    await voting.connect(alice).commitVote(hash);

    await voting.connect(owner).endVote();

    await expect(
      voting.connect(alice).revealVote(candidateId, salt)
    ).to.be.revertedWith("Voting has ended");
  });
});
