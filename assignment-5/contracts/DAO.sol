// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract DAO {

    struct Proposal {
        uint id;
        string description;
        uint voteCount;
        uint noCount;
        bool executed;
        mapping(address => bool) hasVoted;
    }

    uint public proposalCount;
    mapping(uint => Proposal) public proposals;

    address public owner;

    constructor() {
        owner = msg.sender;
    }

    // CREATE PROPOSAL
    function createProposal(string memory _description) public {
        proposalCount++;

        Proposal storage p = proposals[proposalCount];
        p.id = proposalCount;
        p.description = _description;
    }

    // VOTE
    function vote(uint _id, bool _vote) public {
        Proposal storage p = proposals[_id];

        require(!p.hasVoted[msg.sender], "Already voted");

        p.hasVoted[msg.sender] = true;

        if (_vote) {
            p.voteCount++;
        } else {
            p.noCount++;
        }
    }

    // EXECUTE PROPOSAL
    function executeProposal(uint _id) public {
        Proposal storage p = proposals[_id];

        require(!p.executed, "Already executed");

        if (p.voteCount > p.noCount) {
            p.executed = true;
        }
    }

    // VIEW PROPOSAL
    function getProposal(uint _id) public view returns (
        string memory description,
        uint yesVotes,
        uint noVotes,
        bool executed
    ) {
        Proposal storage p = proposals[_id];
        return (p.description, p.voteCount, p.noCount, p.executed);
    }
}