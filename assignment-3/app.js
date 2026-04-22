let provider;
let signer;
let contract;

async function connectWallet() {
  if (window.ethereum) {
    provider = new ethers.providers.Web3Provider(window.ethereum);
    await provider.send("eth_requestAccounts", []);

    signer = provider.getSigner();
    const account = await signer.getAddress();

    document.getElementById("account").innerText = account;

    contract = new ethers.Contract(contractAddress, contractABI, signer);
  } else {
    alert("Install MetaMask");
  }
}

async function setValue() {
  const value = document.getElementById("valueInput").value;
  const tx = await contract.set(value);
  await tx.wait();
  alert("Value set!");
}

async function getValue() {
  const result = await contract.value();
  document.getElementById("result").innerText = result;
}
window.connectWallet = connectWallet;
window.setValue = setValue;
window.getValue = getValue;