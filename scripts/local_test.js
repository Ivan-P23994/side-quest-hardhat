async function main() {
  const [deployer, user] = await ethers.getSigners();

  // Deploy the contract
  const SideQuestVoucher = await ethers.getContractFactory("SideQuestVoucher1155");
  const contract = await SideQuestVoucher.deploy();
  console.log(`✅ Deployed contract at: ${contract.target}`);
  console.log(`Deployer address: ${deployer.address}`);
  console.log(`User address: ${user.address}`);

  // Create voucher types
  let tx = await contract.createVoucherType("Coffee voucher for Dublin café");
  await tx.wait();
  console.log("✅ Created voucher type 1: Coffee voucher");
  tx = await contract.createVoucherType("Show ticket for Olympia Theatre");
  await tx.wait();
  console.log("✅ Created voucher type 2: Show ticket");

  // Mint 10 coffee vouchers to deployer (platform)
  tx = await contract.mintVoucher(deployer.address, 1, 10, "0x");
  await tx.wait();
  console.log("✅ Minted 10 coffee vouchers to platform");

  // Mint 5 show tickets to deployer
  tx = await contract.mintVoucher(deployer.address, 2, 5, "0x");
  await tx.wait();
  console.log("✅ Minted 5 show tickets to platform");

  // Query balances
  let coffeeBalance = await contract.balanceOf(deployer.address, 1);
  let ticketBalance = await contract.balanceOf(deployer.address, 2);
  console.log(`☕ Platform coffee vouchers: ${coffeeBalance}`);
  console.log(`🎫 Platform show tickets: ${ticketBalance}`);

  // Burn 1 coffee voucher (simulate user redeem)
  tx = await contract.burnVoucher(deployer.address, 1, 1);
  await tx.wait();
  console.log("🔥 Burned 1 coffee voucher");

  // Balances after burning
  coffeeBalance = await contract.balanceOf(deployer.address, 1);
  console.log(`☕ Platform coffee vouchers after burn: ${coffeeBalance}`);

  // Print voucher descriptions
  let desc1 = await contract.getVoucherDescription(1);
  let desc2 = await contract.getVoucherDescription(2);
  console.log(`Description 1: ${desc1}`);
  console.log(`Description 2: ${desc2}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
