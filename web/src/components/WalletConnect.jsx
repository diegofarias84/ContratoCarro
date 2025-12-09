import React from 'react'
import './WalletConnect.css'

function WalletConnect({ onConnect, isLoading }) {
  return (
    <div className="wallet-connect-container">
      <div className="card welcome-card">
        <h2>👋 Bem-vindo ao CarNFT Marketplace</h2>
        <p>
          Conecte sua carteira Web3 para começar a comprar e vender automóveis como NFTs.
        </p>
        
        <div className="features">
          <div className="feature">
            <span className="icon">🚗</span>
            <h3>Criar NFTs</h3>
            <p>Registre seus automóveis como NFTs únicos</p>
          </div>
          <div className="feature">
            <span className="icon">🛍️</span>
            <h3>Comprar e Vender</h3>
            <p>Negocie com segurança usando stablecoin</p>
          </div>
          <div className="feature">
            <span className="icon">📊</span>
            <h3>Estatísticas</h3>
            <p>Acompanhe o mercado em tempo real</p>
          </div>
        </div>

        <button 
          className="connect-btn" 
          onClick={onConnect}
          disabled={isLoading}
        >
          {isLoading ? 'Conectando...' : '🔗 Conectar Carteira'}
        </button>
      </div>
    </div>
  )
}

export default WalletConnect
