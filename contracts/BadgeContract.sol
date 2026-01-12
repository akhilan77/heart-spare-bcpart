// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract BadgeContract {
    address public owner;
    mapping(address => bool) public hasBadge;

    event BadgeAwarded(address indexed to);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function awardBadge(address _to) external onlyOwner {
        require(_to != address(0), "Invalid address");
        hasBadge[_to] = true;
        emit BadgeAwarded(_to);
    }
}