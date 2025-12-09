# CarNFT Marketplace - Frontend Web

Site interativo para compra e venda de automóveis como NFTs usando React + ethers.js.

## 🚀 Funcionalidades

- **🔗 Conectar Carteira** - Integração com MetaMask/Web3
- **🚗 Criar NFT** - Registre seus automóveis como NFTs únicos
- **🛍️ Mercado** - Visualize e compre automóveis listados
- **📊 Estatísticas** - Acompanhe dados do mercado em tempo real
- **💳 Pagamento Seguro** - Transações via stablecoin nativa

## 📋 Requisitos

- Node.js 16+ e npm/yarn
- MetaMask ou outro provedor Web3
- Contrato `ContratoCarroNFT` já deployado
- Acesso a stablecoin nativa da rede

## 🛠️ Instalação

### 1. Instalar Dependências

```bash
cd web
npm install
```

### 2. Configurar Endereço do Contrato

Edite `src/App.jsx` e atualize:

```javascript
const CAR_NFT_ADDRESS = '0x...' // Endereço do contrato deployado
const STABLECOIN_ADDRESS = '0x3600000000000000000000000000000000000000'
```

### 3. Iniciar Servidor de Desenvolvimento

```bash
npm run dev
```

O site abrirá automaticamente em `http://localhost:3000`

## 📱 Como Usar

### 1. Conectar Carteira

- Clique em "🔗 Conectar Carteira"
- Aprove a conexão no MetaMask
- Aguarde a confirmação

### 2. Criar um NFT de Automóvel

1. Navegue para "➕ Criar NFT"
2. Preencha os dados do veículo:
   - Marca (ex: Toyota)
   - Modelo (ex: Corolla)
   - Ano de fabricação
   - Placa
   - VIN (número de identificação)
   - Descrição (opcional)
3. Clique "🚗 Criar NFT"
4. Aprove a transação no MetaMask
5. Aguarde confirmação

### 3. Listar para Venda

Após criar um NFT, você pode listá-lo. Esse processo é feito via contrato (veja `ContratoCarroNFT.sol`):

```javascript
// Exemplo de listagem (via console ethers.js ou script)
await carNFT.listarCarro(tokenId, priceInWei)
```

### 4. Comprar um Automóvel

1. Navegue para "🏪 Mercado"
2. Visualize os carros disponíveis
3. Clique "💳 Comprar" no carro desejado
4. Confirme a transação no modal
5. O sistema automaticamente:
   - Aprova transferência de stablecoin
   - Executa a compra
   - Transfere o NFT para sua carteira

### 5. Visualizar Estatísticas

- Navegue para "📊 Estatísticas"
- Veja dados do mercado:
  - Total de carros criados
  - Carros à venda
  - Transações realizadas
  - Volume total

## 🏗️ Estrutura do Projeto

```
web/
├── src/
│   ├── components/
│   │   ├── Header.jsx              # Cabeçalho do site
│   │   ├── WalletConnect.jsx       # Conectar carteira
│   │   ├── CreateCar.jsx           # Formulário criar NFT
│   │   ├── CarMarket.jsx           # Visualizar e comprar
│   │   ├── Statistics.jsx          # Estatísticas
│   │   ├── Dashboard.jsx           # Dashboard (futuro)
│   │   └── *.css                   # Estilos
│   ├── App.jsx                     # Componente principal
│   ├── App.css                     # Estilos do app
│   ├── index.css                   # Estilos globais
│   └── main.jsx                    # Entrada React
├── index.html                      # HTML principal
├── vite.config.js                  # Configuração Vite
├── package.json                    # Dependências
└── README.md                       # Este arquivo
```

## 🔧 Tecnologias Utilizadas

- **React 18** - UI library
- **Vite** - Build tool
- **ethers.js** - Blockchain interaction
- **CSS3** - Styling
- **MetaMask** - Wallet connection

## ⚙️ Configuração do Contrato

### ABI Necessária

O contrato deve incluir as seguintes funções:

```solidity
function criarNFTCarro(...) external
function listarCarro(uint256 tokenId, uint256 price) external
function comprarCarro(uint256 tokenId) external
function obterCarrosDisponiveis() external view returns (uint256[])
function obterDetalhesCarro(uint256 tokenId) external view returns (CarInfo)
function obterListagem(uint256 tokenId) external view returns (CarListing)
function obterTotalCarros() external view returns (uint256)
```

### Endereço da Stablecoin

A stablecoin nativa da rede é:
```
0x3600000000000000000000000000000000000000
```

## 🔐 Segurança

- ✅ Conexão segura via MetaMask
- ✅ Aprovação obrigatória antes de transferências
- ✅ Validação de entrada no frontend
- ✅ Eventos blockchain confirmados antes de UI update
- ✅ Proteção contra ataques XSS (React)

## 📊 Exemplos de Dados

### Criar NFT
```javascript
{
  marca: "Toyota",
  modelo: "Corolla",
  ano: 2023,
  placa: "ABC-1234",
  vin: "12345678901234567",
  descricao: "Corolla branco em perfeito estado"
}
```

### Listar Carro
```javascript
tokenId: 0
price: 25000000000 (25.000 em 6 decimais)
```

## 🚀 Build para Produção

```bash
npm run build
```

Arquivos compilados estarão em `dist/`

## 📝 Variáveis de Ambiente

Opcionalmente, crie um `.env` para configurar:

```
VITE_CAR_NFT_ADDRESS=0x...
VITE_STABLECOIN_ADDRESS=0x3600000000000000000000000000000000000000
```

## 🐛 Troubleshooting

### "Contrato não conectado"
- Verifique se o endereço do contrato está correto em `App.jsx`
- Certifique-se de que está na rede correta

### "Erro ao comprar"
- Verifique se tem saldo de stablecoin
- Garanta que fez `approve` corretamente
- Confirme que o carro ainda está listado

### "MetaMask não conecta"
- Instale MetaMask: https://metamask.io/
- Tente reconectar a carteira
- Verifique console para mensagens de erro

## 📞 Suporte

Para problemas ou sugestões, verifique os logs do console (F12) e contact o desenvolvedor.

## 📄 Licença

MIT

---

**Desenvolvido com ❤️ para CarNFT Marketplace**
