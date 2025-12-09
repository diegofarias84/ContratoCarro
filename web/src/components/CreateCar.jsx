import React, { useState } from 'react'
import './CreateCar.css'

function CreateCar({ contract, account, signer, onCarCreated }) {
  const [formData, setFormData] = useState({
    marca: '',
    modelo: '',
    ano: new Date().getFullYear(),
    placa: '',
    vin: '',
    descricao: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'ano' ? parseInt(value) : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!contract) {
      setMessage({ type: 'error', text: 'Contrato não conectado. Verifique o endereço.' })
      return
    }

    if (!formData.marca || !formData.modelo || !formData.placa || !formData.vin) {
      setMessage({ type: 'error', text: 'Preencha todos os campos obrigatórios' })
      return
    }

    try {
      setIsLoading(true)
      setMessage({ type: '', text: '' })

      const tx = await contract.criarNFTCarro(
        formData.marca,
        formData.modelo,
        formData.ano,
        formData.placa,
        formData.vin,
        formData.descricao
      )

      setMessage({ type: 'success', text: 'Transação enviada... aguardando confirmação' })

      await tx.wait()

      setMessage({ type: 'success', text: '✅ NFT do automóvel criado com sucesso!' })
      setFormData({
        marca: '',
        modelo: '',
        ano: new Date().getFullYear(),
        placa: '',
        vin: '',
        descricao: ''
      })

      setTimeout(() => {
        onCarCreated()
      }, 1000)
    } catch (error) {
      console.error('Erro ao criar NFT:', error)
      setMessage({ 
        type: 'error', 
        text: 'Erro ao criar NFT: ' + (error.reason || error.message) 
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="create-car">
      <div className="card">
        <h2>➕ Criar NFT de Automóvel</h2>

        {message.text && (
          <div className={message.type === 'error' ? 'error' : 'success'}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="marca">Marca *</label>
              <input
                id="marca"
                type="text"
                name="marca"
                value={formData.marca}
                onChange={handleChange}
                placeholder="ex: Toyota"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="modelo">Modelo *</label>
              <input
                id="modelo"
                type="text"
                name="modelo"
                value={formData.modelo}
                onChange={handleChange}
                placeholder="ex: Corolla"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="ano">Ano de Fabricação *</label>
              <input
                id="ano"
                type="number"
                name="ano"
                value={formData.ano}
                onChange={handleChange}
                min="1886"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="placa">Placa *</label>
              <input
                id="placa"
                type="text"
                name="placa"
                value={formData.placa}
                onChange={handleChange}
                placeholder="ex: ABC-1234"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="vin">VIN (Número de Identificação) *</label>
            <input
              id="vin"
              type="text"
              name="vin"
              value={formData.vin}
              onChange={handleChange}
              placeholder="ex: 12345678901234567"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="descricao">Descrição</label>
            <textarea
              id="descricao"
              name="descricao"
              value={formData.descricao}
              onChange={handleChange}
              placeholder="Descreva o estado e características do veículo..."
            />
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="submit-btn"
          >
            {isLoading ? '⏳ Criando...' : '🚗 Criar NFT'}
          </button>
        </form>

        <div className="info-box">
          <h4>ℹ️ Informações</h4>
          <p>
            Ao criar um NFT, você registra um automóvel único na blockchain. 
            Depois, você poderá listá-lo para venda no mercado.
          </p>
        </div>
      </div>
    </div>
  )
}

export default CreateCar
