const fs = require('fs');
const path = require('path');
const { ethers } = require('ethers');

async function main() {
  const rpcUrl = 'http://127.0.0.1:8545';
  const provider = new ethers.JsonRpcProvider(rpcUrl);

  const accounts = await provider.listAccounts();
  const owner = provider.getSigner(0);
  const seller = provider.getSigner(1);
  const buyer = provider.getSigner(2);

  console.log('Conectado ao nó Hardhat em', rpcUrl);
  console.log('Contas:', accounts.slice(0,3));

  // Ler artefatos
  const artifactsDir = path.join(process.cwd(), 'artifacts', 'contracts');
  const carJsonPath = path.join(artifactsDir, 'ContratoCarroNFT.sol', 'ContratoCarroNFT.json');
  const carJson = JSON.parse(fs.readFileSync(carJsonPath, 'utf8'));

  // Usar stablecoin nativa da rede
  const stablecoinAddress = '0x3600000000000000000000000000000000000000';

  // Deploy ContratoCarroNFT (com stablecoin nativa)
  console.log('\n📦 Deployando ContratoCarroNFT...');
  const CarFactory = new ethers.ContractFactory(carJson.abi, carJson.bytecode, owner);
  const carNFT = await CarFactory.deploy(stablecoinAddress);
  await carNFT.waitForDeployment();
  console.log('✅ ContratoCarroNFT deployed to:', carNFT.target || carNFT.address);

  // Exemplo mínimo: criar e listar NFT (não há mint da stablecoin nativa aqui)
  console.log('\n🚗 Criando NFT de automóvel (tokenId 0) via seller');
  await carNFT.connect(seller).criarNFTCarro('Toyota','Corolla',2023,'ABC-1234','12345678901234567','Corolla branco');
  console.log('✅ NFT criado');

  // Listar para venda
  const price = ethers.parseUnits('25000', 6);
  await carNFT.connect(seller).listarCarro(0, price);
  console.log('✅ Carro listado por', ethers.formatUnits(price,6));

  console.log('\n✨ Deploy concluído. Para testar compras, garanta que as contas possuam a stablecoin nativa e façam `approve` para o contrato antes de chamar `comprarCarro`.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
