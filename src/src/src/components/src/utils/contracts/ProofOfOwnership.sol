// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract ProofOfOwnership {
    struct Node {
        uint256 id;
        uint256 price;
        string status;
    }

    Node[] public nodes;

    function getAllNodes() public view returns (Node[] memory) {
        return nodes;
    }

    // Add your contract logic for ownership verification here
}

