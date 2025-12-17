const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Duplicate candidates", function () {
  it("should revert if constructor receives duplicate candidate names", async function () {
    const BasicVoting = await ethers.getContractFactory("BasicVoting");

    await expect(
      BasicVoting.deploy(["Alice", "Alice"])
    ).to.be.revertedWith("Duplicate candidate name");
  });
});
