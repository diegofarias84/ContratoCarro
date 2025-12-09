// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title ContratoCarroNFT
 * @dev Smart contract para compra e venda de automóveis como NFTs usando stablecoin
 */
contract ContratoCarroNFT is ERC721, Ownable {
    // Contador de IDs de NFTs
    uint256 private tokenIdCounter;

    // Endereço do token stablecoin (ex: USDC, USDT, DAI)
    IERC20 public stablecoinToken;

    // Taxa de transação em porcentagem (ex: 250 = 2.5%)
    uint256 public transactionFeePercentage = 250;

    // Estrutura de dados para informações do automóvel
    struct CarInfo {
        string marca;
        string modelo;
        uint256 ano;
        string placa;
        string vin;
        string descricao;
    }

    // Estrutura de dados para anúncio de venda
    struct CarListing {
        address seller;
        uint256 price;
        bool isActive;
    }

    // Mapeamento de tokenId para informações do carro
    mapping(uint256 => CarInfo) public carDetails;

    // Mapeamento de tokenId para anúncio ativo
    mapping(uint256 => CarListing) public listings;

    // Lista de todos os tokenIds listados para venda
    uint256[] public listedTokens;

    // Mapeamento para rastrear se um tokenId está na lista de anúncios
    mapping(uint256 => bool) public isListed;

    // Eventos
    event CarNFTCreated(
        uint256 indexed tokenId,
        address indexed owner,
        string marca,
        string modelo,
        uint256 ano
    );

    event CarListed(
        uint256 indexed tokenId,
        address indexed seller,
        uint256 price
    );

    event CarListingCancelled(uint256 indexed tokenId);

    event CarPurchased(
        uint256 indexed tokenId,
        address indexed buyer,
        address indexed seller,
        uint256 price
    );

    event TransactionFeeUpdated(uint256 newFeePercentage);

    /**
     * @dev Construtor do contrato
     * @param _stablecoinAddress Endereco do contrato ERC20 do stablecoin
     */
    constructor(address _stablecoinAddress) ERC721("CarNFT", "CAR") Ownable(msg.sender) {
        require(
            _stablecoinAddress != address(0),
            "Endereco do stablecoin invalido"
        );
        stablecoinToken = IERC20(_stablecoinAddress);
        tokenIdCounter = 0;
    }

    /**
     * @dev Cria um novo NFT de automóvel
     * @param _marca Marca do automóvel
     * @param _modelo Modelo do automóvel
     * @param _ano Ano de fabricação
     * @param _placa Placa do veículo
     * @param _vin VIN (número de identificação do veículo)
     * @param _descricao Descrição adicional
     */
    function criarNFTCarro(
        string memory _marca,
        string memory _modelo,
        uint256 _ano,
        string memory _placa,
        string memory _vin,
        string memory _descricao
    ) external {
        require(bytes(_marca).length > 0, "Marca nao pode ser vazia");
        require(bytes(_modelo).length > 0, "Modelo nao pode ser vazio");
        require(_ano > 1886 && _ano <= block.timestamp / 365 days + 1970,
            "Ano invalido");

        uint256 tokenId = tokenIdCounter;
        tokenIdCounter++;

        // Mint do NFT
        _safeMint(msg.sender, tokenId);

        // Armazenar informações do carro
        carDetails[tokenId] = CarInfo({
            marca: _marca,
            modelo: _modelo,
            ano: _ano,
            placa: _placa,
            vin: _vin,
            descricao: _descricao
        });

        emit CarNFTCreated(tokenId, msg.sender, _marca, _modelo, _ano);
    }

    /**
     * @dev Lista um automóvel para venda
     * @param _tokenId ID do NFT do automóvel
     * @param _price Preço em stablecoin (com decimais)
     */
    function listarCarro(uint256 _tokenId, uint256 _price) external {
        require(ownerOf(_tokenId) == msg.sender, "Voce nao e o proprietario");
        require(_price > 0, "Preco deve ser maior que zero");
        require(!isListed[_tokenId], "Carro ja esta listado");

        listings[_tokenId] = CarListing({
            seller: msg.sender,
            price: _price,
            isActive: true
        });

        isListed[_tokenId] = true;
        listedTokens.push(_tokenId);

        emit CarListed(_tokenId, msg.sender, _price);
    }

    /**
     * @dev Atualiza o preço de um carro listado
     * @param _tokenId ID do NFT do automóvel
     * @param _newPrice Novo preço em stablecoin
     */
    function atualizarPreco(uint256 _tokenId, uint256 _newPrice) external {
        require(isListed[_tokenId], "Carro nao esta listado");
        require(listings[_tokenId].seller == msg.sender,
            "Apenas o vendedor pode atualizar o preco");
        require(_newPrice > 0, "Preco deve ser maior que zero");

        listings[_tokenId].price = _newPrice;

        emit CarListed(_tokenId, msg.sender, _newPrice);
    }

    /**
     * @dev Cancela a listagem de um automóvel
     * @param _tokenId ID do NFT do automóvel
     */
    function cancelarListagem(uint256 _tokenId) external {
        require(isListed[_tokenId], "Carro nao esta listado");
        require(listings[_tokenId].seller == msg.sender,
            "Apenas o vendedor pode cancelar a listagem");

        listings[_tokenId].isActive = false;
        isListed[_tokenId] = false;

        // Remover da lista de anúncios
        for (uint256 i = 0; i < listedTokens.length; i++) {
            if (listedTokens[i] == _tokenId) {
                listedTokens[i] = listedTokens[listedTokens.length - 1];
                listedTokens.pop();
                break;
            }
        }

        emit CarListingCancelled(_tokenId);
    }

    /**
     * @dev Compra um automóvel listado
     * @param _tokenId ID do NFT do automóvel
     */
    function comprarCarro(uint256 _tokenId) external {
        require(isListed[_tokenId], "Carro nao esta listado para venda");

        CarListing memory listing = listings[_tokenId];
        require(listing.isActive, "Listagem nao esta ativa");

        address seller = listing.seller;
        uint256 price = listing.price;

        require(msg.sender != seller, "Vendedor nao pode comprar seu proprio carro");

        // Calcular taxa
        uint256 fee = (price * transactionFeePercentage) / 10000;
        uint256 sellerAmount = price - fee;

        // Transferir tokens do comprador
        require(
            stablecoinToken.transferFrom(msg.sender, address(this), fee),
            "Transferencia de taxa falhou"
        );
        require(
            stablecoinToken.transferFrom(msg.sender, seller, sellerAmount),
            "Transferencia de pagamento falhou"
        );

        // Transferir NFT
        _transfer(seller, msg.sender, _tokenId);

        // Remover listagem
        listings[_tokenId].isActive = false;
        isListed[_tokenId] = false;

        for (uint256 i = 0; i < listedTokens.length; i++) {
            if (listedTokens[i] == _tokenId) {
                listedTokens[i] = listedTokens[listedTokens.length - 1];
                listedTokens.pop();
                break;
            }
        }

        emit CarPurchased(_tokenId, msg.sender, seller, price);
    }

    /**
     * @dev Retorna a lista de todos os carros disponíveis para venda
     */
    function obterCarrosDisponiveis() external view returns (uint256[] memory) {
        return listedTokens;
    }

    /**
     * @dev Retorna os detalhes de um carro específico
     * @param _tokenId ID do NFT do automóvel
     */
    function obterDetalhesCarro(uint256 _tokenId)
        external
        view
        returns (CarInfo memory)
    {
        require(_exists(_tokenId), "Token nao existe");
        return carDetails[_tokenId];
    }

    /**
     * @dev Retorna a listagem de um carro específico
     * @param _tokenId ID do NFT do automóvel
     */
    function obterListagem(uint256 _tokenId)
        external
        view
        returns (CarListing memory)
    {
        require(_exists(_tokenId), "Token nao existe");
        return listings[_tokenId];
    }

    /**
     * @dev Retorna o número total de carros criados
     */
    function obterTotalCarros() external view returns (uint256) {
        return tokenIdCounter;
    }

    /**
     * @dev Atualiza a taxa de transação (apenas owner)
     * @param _newFeePercentage Nova taxa em basis points (ex: 250 = 2.5%)
     */
    function atualizarTaxaTransacao(uint256 _newFeePercentage)
        external
        onlyOwner
    {
        require(_newFeePercentage <= 10000, "Taxa nao pode ser maior que 100%");
        transactionFeePercentage = _newFeePercentage;
        emit TransactionFeeUpdated(_newFeePercentage);
    }

    /**
     * @dev Saca as taxas acumuladas (apenas owner)
     * @param _amount Quantidade a sacar
     */
    function sacarTaxas(uint256 _amount) external onlyOwner {
        require(
            stablecoinToken.transfer(msg.sender, _amount),
            "Saque de taxas falhou"
        );
    }

    /**
     * @dev Retorna o saldo de taxas no contrato
     */
    function obterSaldoTaxas() external view returns (uint256) {
        return stablecoinToken.balanceOf(address(this));
    }

    // Função interna para verificar se um token existe
    function _exists(uint256 tokenId) internal view returns (bool) {
        try this.ownerOf(tokenId) returns (address) {
            return true;
        } catch {
            return false;
        }
    }
}
