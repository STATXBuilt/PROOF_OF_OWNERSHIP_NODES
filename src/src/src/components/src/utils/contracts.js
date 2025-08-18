import { ethers } from 'ethers';
import ProofOfOwnershipAbi from '../../contracts/ProofOfOwnership.json';

const contractAddress = process.env.REACT_APP_CONTRACT_ADDRESS;

export async function connectWallet() {
  if (window.ethereum) {
    const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
    return accounts[0];
  }
  return null;
}

export async function getNodes() {
  if (!window.ethereum) return [];
  const provider = new ethers.BrowserProvider(window.ethereum);
  const contract = new ethers.Contract(contractAddress, ProofOfOwnershipAbi, provider);
  return await contract.getAllNodes()
