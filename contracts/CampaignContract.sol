// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "./DonationVault.sol";

contract CampaignContract {
    DonationVault public vault;
    address public owner;

    mapping(address => uint256) public donations;
    uint256 public totalDonations;

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    constructor(address _vault) {
        require(_vault != address(0), "Vault address required");
        vault = DonationVault(payable(_vault));
        owner = msg.sender;
    }

    function donate() external payable {
        require(msg.value > 0, "Must send ETH");
        donations[msg.sender] += msg.value;
        totalDonations += msg.value;
        // Forward funds to the vault where they are held
        (bool sent, ) = payable(address(vault)).call{value: msg.value}("");
        require(sent, "Failed to forward to vault");
    }

    function releaseFunds(address payable _to, uint256 _amount) external onlyOwner {
        vault.releaseFunds(_to, _amount);
    }
}