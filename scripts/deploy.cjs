(async () => {
  const hardhat = await import("hardhat");
  const { ethers } = hardhat;

  async function main() {
    console.log("🚀 Iniciando deploy dos contratos...\n");
  // Usar stablecoin nativa da rede (endereco fornecido)
  const stablecoinAddress = '0x3600000000000000000000000000000000000000';

  // Deploy do ContratoCarroNFT
  console.log("\n📦 Deployando ContratoCarroNFT...");
  const ContratoCarroNFT = await ethers.getContractFactory("ContratoCarroNFT");
  const carNFT = await ContratoCarroNFT.deploy(stablecoinAddress);
  await carNFT.deployed();
  const carNFTAddress = carNFT.address;
  console.log("✅ ContratoCarroNFT deployed to:", carNFTAddress);

  console.log("\n📋 Endereços dos contratos:");
  console.log("----------------------------");
  console.log("Stablecoin (nativa):", stablecoinAddress);
  console.log("ContratoCarroNFT:", carNFTAddress);
  console.log("----------------------------\n");

  // Exemplo mínimo: criar e listar um NFT (não há mint da stablecoin nativa neste script)
  const [owner, seller] = await ethers.getSigners();
  console.log("🚗 Criando NFT de um automóvel com a conta 'seller'...");
  const tx1 = await carNFT.connect(seller).criarNFTCarro(
    "Toyota",
    "Corolla",
    2023,
    "ABC-1234",
    "12345678901234567",
    "Corolla branco em perfeito estado"
  );
  await tx1.wait();
  console.log("✅ NFT criado (Token ID: 0)\n");

  console.log("📌 Listando o carro para venda (exemplo)...");
  const price = ethers.utils.parseUnits("25000", 6);
  const tx2 = await carNFT.connect(seller).listarCarro(0, price);
  await tx2.wait();
  console.log(`✅ Carro listado por ${ethers.utils.formatUnits(price, 6)} (valor em stablecoin nativa)\n`);

  console.log("✨ Deploy concluído. Para simular compras, garanta que as contas tenham stablecoin nativa e façam `approve` ao contrato antes de chamar `comprarCarro`.");
  }

  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
