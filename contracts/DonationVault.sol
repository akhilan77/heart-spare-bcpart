// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract DonationVault {
    address public campaignContract;
    bool public isLocked;

    modifier onlyCampaignContract() {
        require(msg.sender == campaignContract, "Not authorized");
        _;
    }

    function setCampaignContract(address _campaign) external {
        require(!isLocked, "Already initialized");
        campaignContract = _campaign;
        isLocked = true;
    }

    receive() external payable {}

    function releaseFunds(address payable _to, uint256 _amount) external onlyCampaignContract {
        require(address(this).balance >= _amount, "Insufficient vault balance");
        _to.transfer(_amount);
    }

    function vaultBalance() external view returns (uint256) {
        return address(this).balance;
    }
}
