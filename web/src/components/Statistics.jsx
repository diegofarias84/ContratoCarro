import React from 'react'
import './Statistics.css'

function Statistics({ stats }) {
  return (
    <div className="statistics">
      <div className="card">
        <h2>📊 Estatísticas do Mercado</h2>

        <div className="stats-grid">
          <div className="stat-box">
            <h3>Total de Carros</h3>
            <p className="value">{stats.totalCars}</p>
            <p className="label">NFTs criados</p>
          </div>

          <div className="stat-box">
            <h3>Carros à Venda</h3>
            <p className="value">{stats.listedCars}</p>
            <p className="label">Listados no mercado</p>
          </div>

          <div className="stat-box">
            <h3>Transações</h3>
            <p className="value">{stats.totalTransactions}</p>
            <p className="label">Compras realizadas</p>
          </div>

          <div className="stat-box">
            <h3>Volume Total</h3>
            <p className="value">{stats.totalVolume}</p>
            <p className="label">Em stablecoin</p>
          </div>
        </div>

        <div className="info-section">
          <h3>ℹ️ Sobre o Mercado</h3>
          <div className="info-grid">
            <div className="info-card">
              <h4>🔗 Rede</h4>
              <p>Utiliza stablecoin nativa da rede: 0x3600000000000000000000000000000000000000</p>
            </div>

            <div className="info-card">
              <h4>💰 Taxas</h4>
              <p>Taxa de transação padrão: 2.5% (configurável pelo administrador)</p>
            </div>

            <div className="info-card">
              <h4>🔒 Segurança</h4>
              <p>Contratos auditados com transferência segura via ERC20 e ERC721</p>
            </div>

            <div className="info-card">
              <h4>🚗 Funcionalidades</h4>
              <p>Criar NFTs, listar para venda, comprar, cancelar listagens e atualizar preços</p>
            </div>
          </div>
        </div>

        <div className="data-info">
          <p>📈 Os dados são atualizados em tempo real através da blockchain.</p>
          <p>ℹ️ Atualize a página para ver os dados mais recentes.</p>
        </div>
      </div>
    </div>
  )
}

export default Statistics
