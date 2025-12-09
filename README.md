# Contrato de Compra e Venda de Automóveis NFT

Um smart contract em Solidity para compra e venda de automóveis representados como NFTs (ERC721), utilizando stablecoin (ERC20) para pagamento.

## Funcionalidades

### 1. **Criar NFT de Automóvel** ✅
- Função: `criarNFTCarro()`
- Cria um novo NFT representando um automóvel
- Armazena dados do carro: marca, modelo, ano, placa, VIN e descrição
- Eventos: `CarNFTCreated`

### 2. **Listar Automóvel para Venda** ✅
- Função: `listarCarro(tokenId, price)`
- Vendedor lista seu NFT por um preço em stablecoin
- Suporta atualização de preço: `atualizarPreco()`
- Suporta cancelamento: `cancelarListagem()`
- Eventos: `CarListed`, `CarListingCancelled`

### 3. **Comprar Automóvel** ✅
- Função: `comprarCarro(tokenId)`
- Comprador transfere stablecoin e recebe o NFT
- Taxa de transação configurable (padrão: 2.5%)
- Eventos: `CarPurchased`

### 4. **Gerenciar Lista de Automóveis** ✅
- Função: `obterCarrosDisponiveis()` - lista todos os carros à venda
- Função: `obterDetalhesCarro(tokenId)` - detalhes específicos
- Função: `obterListagem(tokenId)` - informações de venda
- Função: `obterTotalCarros()` - total de carros criados

## Arquitetura

### Smart Contracts

#### 1. **ContratoCarroNFT.sol**
- Implementa ERC721 (padrão de NFT)
- Implementa Ownable (controle de admin)
- Integração com ERC20 (stablecoin)
- Gerenciam listagens e vendas


## Estrutura do Projeto

```
ContratoCarro/
├── contracts/
│   └── ContratoCarroNFT.sol      # Smart contract principal (usa stablecoin nativa da rede)
├── scripts/
│   └── deploy.js                 # Script de deploy e exemplo
├── hardhat.config.js             # Configuração Hardhat
├── package.json
└── README.md
```

## Como Usar

### Instalação

```bash
cd ContratoCarro
npm install --legacy-peer-deps
```

### Compilar

```bash
npx hardhat compile
```

### Deploy

```bash
npx hardhat run scripts/deploy.js
```

O script de deploy:
1. Deploy do `ContratoCarroNFT` apontando para a stablecoin nativa (endereço: `0x3600000000000000000000000000000000000000`)
2. Cria um NFT de automóvel
3. Lista para venda
4. (Opcional) Simula uma compra — garanta que as contas tenham stablecoin nativa e façam `approve`

### Exemplo de Uso

```javascript
// Criar um novo automóvel NFT
await carNFT.criarNFTCarro(
  "Toyota",
  "Corolla",
  2023,
  "ABC-1234",
  "12345678901234567",
  "Corolla branco em perfeito estado"
);

// Listar para venda por 25000 stablecoin
const price = hre.ethers.parseUnits("25000", 6);
await carNFT.listarCarro(0, price);

// Comprador aprova transferência
await stablecoin.approve(carNFTAddress, price);

// Comprador adquire o carro
await carNFT.comprarCarro(0);
```

## Funções Principais

### Vendedor

| Função | Descrição |
|--------|-----------|
| `criarNFTCarro()` | Criar novo NFT de carro |
| `listarCarro()` | Listar carro para venda |
| `atualizarPreco()` | Atualizar preço |
| `cancelarListagem()` | Remover listagem |

### Comprador

| Função | Descrição |
|--------|-----------|
| `approve()` (token) | Autorizar pagamento |
| `comprarCarro()` | Adquirir o carro |

### Admin (Owner)

| Função | Descrição |
|--------|-----------|
| `atualizarTaxaTransacao()` | Alterar % de taxa |
| `sacarTaxas()` | Retirar taxas acumuladas |
| `obterSaldoTaxas()` | Ver saldo de taxas |

### Consultas

| Função | Descrição |
|--------|-----------|
| `obterCarrosDisponiveis()` | Lista de carros à venda |
| `obterDetalhesCarro()` | Informações do carro |
| `obterListagem()` | Dados da venda |
| `obterTotalCarros()` | Total de NFTs |

## Estrutura de Dados

### CarInfo
```solidity
struct CarInfo {
    string marca;        // Toyota, BMW, etc
    string modelo;       // Corolla, 320i, etc
    uint256 ano;         // Ano de fabricação
    string placa;        // Placa do veículo
    string vin;          // Número de identificação
    string descricao;    // Descrição adicional
}
```

### CarListing
```solidity
struct CarListing {
    address seller;      // Endereço do vendedor
    uint256 price;       // Preço em stablecoin
    bool isActive;       // Status da venda
}
```

## Segurança

- ✅ Apenas o proprietário pode listar seu carro
- ✅ Apenas o vendedor pode atualizar/cancelar listagem
- ✅ Impossível comprar seu próprio carro
- ✅ Apenas owner pode gerenciar taxas
- ✅ Validações de entrada de dados
- ✅ Uso de ReentrancyGuard (recomendado para ambiente de produção)

## Gas Optimization

- Taxa de transação em basis points para precision
- Remoção eficiente de listagens do array
- Mapping para O(1) lookup

## Próximas Melhorias

1. **ReentrancyGuard** - Proteção contra ataques de reentrada
2. **Oferta/Lance** - Sistema de leilão
3. **Histórico** - Rastreamento de propriedade anterior
4. **Escrow** - Depósito em garantia para maior segurança
5. **Integração com dados reais** - Verificação de chassi/placa
6. **Multi-chain** - Deploy em várias blockchains

## Licença

MIT

## Contato

Para dúvidas ou sugestões, entre em contato!
