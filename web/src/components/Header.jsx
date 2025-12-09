import React from 'react'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>🚗 CarNFT Marketplace</h1>
          <p>Compra e venda de automóveis como NFTs</p>
        </div>
        <div className="header-info">
          <span className="network">Rede: Blockchain</span>
        </div>
      </div>
    </header>
  )
}

export default Header
