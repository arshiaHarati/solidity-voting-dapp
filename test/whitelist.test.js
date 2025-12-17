const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Whitelist: only whitelisted can register vote (reveal)", function () {
  it("non-whitelisted cannot reveal, whitelisted can reveal and vote is counted", async function () {
    const [owner, alice] = await ethers.getSigners();

    const BasicVoting = await ethers.getContractFactory("BasicVoting");
    const voting = await BasicVoting.deploy(["Alice","Bob","Charlie"]);
    await voting.waitForDeployment();

    await voting.connect(owner).setVotingTime(0, 600); 

    const candidateId = 0;
    const salt = "my-salt";
    const hashedVote = ethers.keccak256(
      ethers.solidityPacked(["uint256", "string"], [candidateId, salt])
    );

    await voting.connect(alice).commitVote(hashedVote);

    await expect(
      voting.connect(alice).revealVote(candidateId, salt)
    ).to.be.revertedWith("You are not in whitelist");

    await voting.connect(owner).addVoter(alice.address);
    expect(await voting.checkWhitelist(alice.address)).to.equal(true);

    await expect(
      voting.connect(alice).revealVote(candidateId, salt)
    ).to.not.be.reverted;

    expect(await voting.getVotes("Alice")).to.equal(1);
    expect(await voting.getVoterCount()).to.equal(1);
  });
});
