// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title MockStablecoin
 * @dev Mock stablecoin para testes (similar a USDC/USDT)
 */
contract MockStablecoin is ERC20, Ownable {
    constructor() ERC20("Mock Stablecoin", "mUSDC") Ownable(msg.sender) {}

    /**
     * @dev Minta tokens para testes
     * @param _to Endereço para receber os tokens
     * @param _amount Quantidade de tokens
     */
    function mint(address _to, uint256 _amount) external onlyOwner {
        _mint(_to, _amount);
    }

    /**
     * @dev Retorna o número de decimais (padrão ERC20)
     */
    function decimals() public view override returns (uint8) {
        return 6; // Similar a USDC
    }
}
