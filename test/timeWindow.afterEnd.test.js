const { expect } = require("chai");
const { ethers, network } = require("hardhat");

describe("Time window", function () {
  it("should revert reveal after endTime", async function () {
    const [owner, alice] = await ethers.getSigners();

    const BasicVoting = await ethers.getContractFactory("BasicVoting");
    const voting = await BasicVoting.deploy(["Alice","Bob","Charlie"]);
    await voting.waitForDeployment();

    await voting.connect(owner).addVoter(alice.address);

    await voting.connect(owner).setVotingTime(0, 10);

    const candidateId = 2;
    const salt = "salt";
    const hash = ethers.keccak256(
      ethers.solidityPacked(["uint256", "string"], [candidateId, salt])
    );
    await voting.connect(alice).commitVote(hash);

    await network.provider.send("evm_increaseTime", [11]);
    await network.provider.send("evm_mine");

    await expect(
      voting.connect(alice).revealVote(candidateId, salt)
    ).to.be.revertedWith("Voting is not active");
  });
});
