async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts with the account:", deployer.address);

  const SideQuestVoucher = await ethers.getContractFactory("SideQuestVoucher1155");
  const contract = await SideQuestVoucher.deploy();

  console.log("SideQuestVoucher1155 deployed to:", contract.target);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
