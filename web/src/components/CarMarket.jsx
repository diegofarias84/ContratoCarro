import React, { useState, useEffect } from 'react'
import './CarMarket.css'

function CarMarket({ contract, stablecoinContract, account, signer, onTransactionComplete }) {
  const [cars, setCars] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })
  const [selectedCar, setSelectedCar] = useState(null)
  const [showBuyModal, setShowBuyModal] = useState(false)

  useEffect(() => {
    loadCars()
  }, [contract])

  const loadCars = async () => {
    try {
      setIsLoading(true)
      if (!contract) return

      const listedTokenIds = await contract.obterCarrosDisponiveis()

      const carsData = []
      for (const tokenId of listedTokenIds) {
        const carDetails = await contract.obterDetalhesCarro(tokenId)
        const listing = await contract.obterListagem(tokenId)
        const owner = await contract.ownerOf(tokenId)

        carsData.push({
          tokenId: tokenId.toString(),
          ...carDetails,
          price: listing.price,
          seller: listing.seller,
          owner: owner
        })
      }

      setCars(carsData)
    } catch (error) {
      console.error('Erro ao carregar carros:', error)
      setMessage({ type: 'error', text: 'Erro ao carregar carros' })
    } finally {
      setIsLoading(false)
    }
  }

  const handleBuyCar = (car) => {
    setSelectedCar(car)
    setShowBuyModal(true)
  }

  const confirmBuy = async () => {
    if (!selectedCar || !contract || !stablecoinContract) return

    try {
      setIsLoading(true)
      setMessage({ type: '', text: '' })

      // Aprovar transferência de stablecoin
      const approveTx = await stablecoinContract.approve(
        contract.target,
        selectedCar.price
      )
      setMessage({ type: 'success', text: 'Aprovação enviada...' })
      await approveTx.wait()

      // Comprar carro
      const buyTx = await contract.comprarCarro(selectedCar.tokenId)
      setMessage({ type: 'success', text: 'Compra sendo processada...' })
      await buyTx.wait()

      setMessage({ type: 'success', text: '✅ Carro comprado com sucesso!' })
      setShowBuyModal(false)
      setSelectedCar(null)

      setTimeout(() => {
        loadCars()
        onTransactionComplete()
      }, 1000)
    } catch (error) {
      console.error('Erro ao comprar carro:', error)
      setMessage({ 
        type: 'error', 
        text: 'Erro ao comprar: ' + (error.reason || error.message) 
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="car-market">
      <div className="card">
        <h2>🏪 Mercado de Automóveis</h2>

        {message.text && (
          <div className={message.type === 'error' ? 'error' : 'success'}>
            {message.text}
          </div>
        )}

        {isLoading && <div className="loading">⏳ Carregando carros...</div>}

        {cars.length === 0 && !isLoading && (
          <div className="empty-state">
            <p>🚗 Nenhum carro listado no momento.</p>
            <p>Seja o primeiro a listar um automóvel!</p>
          </div>
        )}

        <div className="grid">
          {cars.map(car => (
            <div key={car.tokenId} className="car-card">
              <div className="car-card-header">
                <h3>{car.marca}</h3>
                <p className="model">{car.modelo}</p>
              </div>

              <div className="car-card-body">
                <div className="car-detail">
                  <span className="car-detail-label">Ano:</span>
                  <span className="car-detail-value">{car.ano}</span>
                </div>
                <div className="car-detail">
                  <span className="car-detail-label">Placa:</span>
                  <span className="car-detail-value">{car.placa}</span>
                </div>
                <div className="car-detail">
                  <span className="car-detail-label">VIN:</span>
                  <span className="car-detail-value text-mono">{car.vin.substring(0, 12)}...</span>
                </div>

                {car.descricao && (
                  <div className="description">
                    <p>{car.descricao}</p>
                  </div>
                )}

                <div className="price">
                  {(Number(car.price) / 1e6).toFixed(2)} USDC
                </div>
              </div>

              <div className="car-card-footer">
                <button
                  onClick={() => handleBuyCar(car)}
                  disabled={isLoading || car.seller.toLowerCase() === account?.toLowerCase()}
                  className="buy-btn"
                >
                  💳 Comprar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showBuyModal && selectedCar && (
        <div className="modal-overlay" onClick={() => setShowBuyModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>Confirmar Compra</h3>
            <p><strong>{selectedCar.marca} {selectedCar.modelo}</strong></p>
            <p>Preço: <strong>{(Number(selectedCar.price) / 1e6).toFixed(2)} USDC</strong></p>

            <div className="modal-actions">
              <button onClick={confirmBuy} disabled={isLoading} className="confirm-btn">
                {isLoading ? '⏳ Processando...' : '✅ Confirmar'}
              </button>
              <button onClick={() => setShowBuyModal(false)} disabled={isLoading} className="cancel-btn">
                ❌ Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CarMarket
