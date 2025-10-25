import { expect } from "chai";
import { ethers } from "hardhat";

describe("SoulboundDegree", function () {
  let SoulboundDegree: any;
  let soulboundDegree: any;
  let owner: any;
  let addr1: any;
  let addr2: any;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();

    const SoulboundDegreeFactory = await ethers.getContractFactory("SoulboundDegree");
    soulboundDegree = await SoulboundDegreeFactory.deploy();

  });

  describe("Deployment", function () {
    it("Should set the right owner", async function () {
      const REGISTRAR_ROLE = await soulboundDegree.REGISTRAR_ROLE();
      expect(await soulboundDegree.hasRole(REGISTRAR_ROLE, owner.address)).to.be.true;
    });
  });

  describe("Minting", function () {
    it("Should allow REGISTRAR to mint a degree", async function () {
      const metadataURI = "ipfs://some-hash";
      const metadataHash = ethers.utils.keccak256(ethers.utils.toUtf8Bytes("some-data"));

      await expect(soulboundDegree.mintDegree(addr1.address, metadataURI, metadataHash))
        .to.emit(soulboundDegree, "DegreeIssued")
        .withArgs(0, addr1.address, metadataURI);

      expect(await soulboundDegree.ownerOf(0)).to.equal(addr1.address);
      expect(await soulboundDegree.tokenURI(0)).to.equal(metadataURI);
    });

    it("Should not allow non-REGISTRAR to mint a degree", async function () {
      const metadataURI = "ipfs://some-hash";
      const metadataHash = ethers.utils.keccak256(ethers.utils.toUtf8Bytes("some-data"));

      await expect(soulboundDegree.connect(addr1).mintDegree(addr2.address, metadataURI, metadataHash))
        .to.be.reverted;
    });
  });

  describe("Revoking", function () {
    beforeEach(async function () {
      const metadataURI = "ipfs://some-hash";
      const metadataHash = ethers.utils.keccak256(ethers.utils.toUtf8Bytes("some-data"));
      await soulboundDegree.mintDegree(addr1.address, metadataURI, metadataHash);
    });

    it("Should allow REGISTRAR to revoke a degree", async function () {
      await expect(soulboundDegree.revokeDegree(0))
        .to.emit(soulboundDegree, "DegreeRevoked")
        .withArgs(0);

      await expect(soulboundDegree.ownerOf(0)).to.be.revertedWith("ERC721: invalid token ID");
    });

    it("Should not allow non-REGISTRAR to revoke a degree", async function () {
      await expect(soulboundDegree.connect(addr1).revokeDegree(0))
        .to.be.reverted;
    });
  });

  describe("Soulbound", function () {
    beforeEach(async function () {
      const metadataURI = "ipfs://some-hash";
      const metadataHash = ethers.utils.keccak256(ethers.utils.toUtf8Bytes("some-data"));
      await soulboundDegree.mintDegree(addr1.address, metadataURI, metadataHash);
    });

    it("Should not allow token transfer", async function () {
      await expect(soulboundDegree.connect(addr1).transferFrom(addr1.address, addr2.address, 0))
        .to.be.revertedWith("Soulbound: token is non-transferable");
    });
  });
});