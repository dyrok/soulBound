// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";

contract SoulboundDegree is ERC721, AccessControl {
    bytes32 public constant REGISTRAR_ROLE = keccak256("REGISTRAR_ROLE");
    bytes32 public constant AUDITOR_ROLE = keccak256("AUDITOR_ROLE");

    uint256 private _nextTokenId;

    struct Degree {
        string metadataURI;
        bytes32 metadataHash;
    }

    mapping(uint256 => Degree) private _degrees;

    event DegreeIssued(uint256 indexed tokenId, address indexed to, string metadataURI);
    event DegreeRevoked(uint256 indexed tokenId);

    constructor() ERC721("SoulboundDegree", "SBD") {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(REGISTRAR_ROLE, msg.sender);
        _grantRole(AUDITOR_ROLE, msg.sender);
    }

    function mintDegree(address to, string memory metadataURI, bytes32 metadataHash) public onlyRole(REGISTRAR_ROLE) {
        uint256 tokenId = _nextTokenId++;
        _mint(to, tokenId);
        _degrees[tokenId] = Degree(metadataURI, metadataHash);
        emit DegreeIssued(tokenId, to, metadataURI);
    }

    function revokeDegree(uint256 tokenId) public onlyRole(REGISTRAR_ROLE) {
        _burn(tokenId);
        emit DegreeRevoked(tokenId);
    }

    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        require(_exists(tokenId), "ERC721Metadata: URI query for nonexistent token");
        return _degrees[tokenId].metadataURI;
    }

    function _beforeTokenTransfer(address from, address to, uint256 firstTokenId, uint256 batchSize) internal override {
        require(from == address(0) || to == address(0), "Soulbound: token is non-transferable");
        super._beforeTokenTransfer(from, to, firstTokenId, batchSize);
    }

    function supportsInterface(bytes4 interfaceId) public view override(ERC721, AccessControl) returns (bool) {
        return super.supportsInterface(interfaceId);
    }
}
