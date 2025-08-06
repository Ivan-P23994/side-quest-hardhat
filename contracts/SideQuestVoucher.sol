// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title SideQuestVoucher1155
 * @notice Platform-controlled ERC-1155 for bulk-mintable, burnable vouchers with descriptions
 */
contract SideQuestVoucher1155 is ERC1155, Ownable {
    // Next voucher type ID to be assigned
    uint256 public nextVoucherTypeId = 1;

    // Mapping: voucher type ID => description
    mapping(uint256 => string) public voucherDescriptions;

    // Emitted when a new voucher type is created
    event VoucherTypeCreated(uint256 indexed id, string description);

    // *** FIX: Add the required initialOwner argument to Ownable ***
    constructor()
        ERC1155("https://sidequest.example/api/voucher/{id}.json")
        Ownable(msg.sender)
    {}

    /**
     * @dev Create a new voucher type with a description, returns the new voucher type ID.
     */
    function createVoucherType(string memory description) public onlyOwner returns (uint256) {
        uint256 id = nextVoucherTypeId;
        voucherDescriptions[id] = description;
        nextVoucherTypeId++;
        emit VoucherTypeCreated(id, description);
        return id;
    }

    /**
     * @dev Mint new vouchers of a given type to an address. Only owner can mint.
     */
    function mintVoucher(address to, uint256 id, uint256 amount, bytes memory data) public onlyOwner {
        require(bytes(voucherDescriptions[id]).length > 0, "Voucher type does not exist");
        _mint(to, id, amount, data);
    }

    /**
     * @dev Batch mint multiple voucher types and amounts to an address.
     */
    function mintVouchersBatch(address to, uint256[] memory ids, uint256[] memory amounts, bytes memory data) public onlyOwner {
        require(ids.length == amounts.length, "IDs and amounts length mismatch");
        for (uint i = 0; i < ids.length; i++) {
            require(bytes(voucherDescriptions[ids[i]]).length > 0, "One or more voucher types do not exist");
        }
        _mintBatch(to, ids, amounts, data);
    }

    /**
     * @dev Burn (destroy) a voucher after use. Can be called by the voucher holder or approved.
     */
    function burnVoucher(address from, uint256 id, uint256 amount) public {
        require(
            from == _msgSender() || isApprovedForAll(from, _msgSender()),
            "Caller is not owner nor approved"
        );
        _burn(from, id, amount);
    }

    /**
     * @dev Get description for a voucher type (optional: can be read from contract)
     */
    function getVoucherDescription(uint256 id) public view returns (string memory) {
        return voucherDescriptions[id];
    }
}
