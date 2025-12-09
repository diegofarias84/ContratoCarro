import React, { useState, useEffect } from 'react'
import { ethers } from 'ethers'
import Header from './components/Header'
import WalletConnect from './components/WalletConnect'
import Dashboard from './components/Dashboard'
import CreateCar from './components/CreateCar'
import CarMarket from './components/CarMarket'
import Statistics from './components/Statistics'
import './App.css'

function App() {
  const [account, setAccount] = useState(null)
  const [provider, setProvider] = useState(null)
  const [signer, setSigner] = useState(null)
  const [contract, setContract] = useState(null)
  const [stablecoinContract, setStablecoinContract] = useState(null)
  const [activeTab, setActiveTab] = useState('market')
  const [stats, setStats] = useState({
    totalCars: 0,
    listedCars: 0,
    totalTransactions: 0,
    totalVolume: '0'
  })
  const [isLoading, setIsLoading] = useState(false)

  // ABI do ContratoCarroNFT (simplificado)
  const CAR_NFT_ABI = [
    'function criarNFTCarro(string marca, string modelo, uint256 ano, string placa, string vin, string descricao) external',
    'function listarCarro(uint256 tokenId, uint256 price) external',
    'function comprarCarro(uint256 tokenId) external',
    'function cancelarListagem(uint256 tokenId) external',
    'function atualizarPreco(uint256 tokenId, uint256 newPrice) external',
    'function obterCarrosDisponiveis() external view returns (uint256[])',
    'function obterDetalhesCarro(uint256 tokenId) external view returns (tuple(string marca, string modelo, uint256 ano, string placa, string vin, string descricao))',
    'function obterListagem(uint256 tokenId) external view returns (tuple(address seller, uint256 price, bool isActive))',
    'function obterTotalCarros() external view returns (uint256)',
    'function ownerOf(uint256 tokenId) external view returns (address)',
    'event CarNFTCreated(uint256 indexed tokenId, address indexed owner, string marca, string modelo, uint256 ano)',
    'event CarListed(uint256 indexed tokenId, address indexed seller, uint256 price)',
    'event CarPurchased(uint256 indexed tokenId, address indexed buyer, address indexed seller, uint256 price)',
  ]

  const STABLECOIN_ABI = [
    'function approve(address spender, uint256 amount) external returns (bool)',
    'function balanceOf(address account) external view returns (uint256)',
    'function allowance(address owner, address spender) external view returns (uint256)',
  ]

  const CAR_NFT_ADDRESS = '0x' // Será preenchido após deploy
  const STABLECOIN_ADDRESS = '0x3600000000000000000000000000000000000000'

  useEffect(() => {
    if (account && provider) {
      loadStats()
    }
  }, [account, provider])

  const connectWallet = async () => {
    try {
      setIsLoading(true)
      if (!window.ethereum) {
        alert('Por favor, instale MetaMask ou outro provedor Web3')
        return
      }

      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()

      setAccount(accounts[0])
      setProvider(provider)
      setSigner(signer)

      // Inicializar contratos
      if (CAR_NFT_ADDRESS !== '0x') {
        const carNFT = new ethers.Contract(CAR_NFT_ADDRESS, CAR_NFT_ABI, signer)
        const stablecoin = new ethers.Contract(STABLECOIN_ADDRESS, STABLECOIN_ABI, signer)
        setContract(carNFT)
        setStablecoinContract(stablecoin)
      }
    } catch (error) {
      console.error('Erro ao conectar wallet:', error)
      alert('Erro ao conectar wallet: ' + error.message)
    } finally {
      setIsLoading(false)
    }
  }

  const disconnectWallet = () => {
    setAccount(null)
    setProvider(null)
    setSigner(null)
    setContract(null)
    setStablecoinContract(null)
  }

  const loadStats = async () => {
    try {
      if (!contract) return

      const total = await contract.obterTotalCarros()
      const listed = await contract.obterCarrosDisponiveis()

      setStats({
        totalCars: total.toString(),
        listedCars: listed.length.toString(),
        totalTransactions: 0,
        totalVolume: '0'
      })
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error)
    }
  }

  return (
    <div className="app">
      <Header />
      
      <div className="container">
        {!account ? (
          <WalletConnect onConnect={connectWallet} isLoading={isLoading} />
        ) : (
          <>
            <div className="wallet-info">
              <p>Conectado: <strong>{account.substring(0, 6)}...{account.substring(38)}</strong></p>
              <button onClick={disconnectWallet} className="disconnect-btn">Desconectar</button>
            </div>

            <div className="tabs">
              <button 
                className={`tab-btn ${activeTab === 'market' ? 'active' : ''}`}
                onClick={() => setActiveTab('market')}
              >
                🏪 Mercado
              </button>
              <button 
                className={`tab-btn ${activeTab === 'create' ? 'active' : ''}`}
                onClick={() => setActiveTab('create')}
              >
                ➕ Criar NFT
              </button>
              <button 
                className={`tab-btn ${activeTab === 'stats' ? 'active' : ''}`}
                onClick={() => setActiveTab('stats')}
              >
                📊 Estatísticas
              </button>
            </div>

            {activeTab === 'market' && (
              <CarMarket 
                contract={contract}
                stablecoinContract={stablecoinContract}
                account={account}
                signer={signer}
                onTransactionComplete={loadStats}
              />
            )}

            {activeTab === 'create' && (
              <CreateCar 
                contract={contract}
                account={account}
                signer={signer}
                onCarCreated={loadStats}
              />
            )}

            {activeTab === 'stats' && (
              <Statistics stats={stats} />
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default App
