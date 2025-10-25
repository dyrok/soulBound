import { ethers } from "hardhat";

async function main() {
  const SoulboundDegreeFactory = await ethers.getContractFactory("SoulboundDegree");
  const soulboundDegree = await SoulboundDegreeFactory.deploy();

  await soulboundDegree.deployed();

  console.log("SoulboundDegree deployed to:", soulboundDegree.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});