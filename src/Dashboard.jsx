import {parseUnits, BrowserProvider, Contract } from 'ethers';
import React, { useState, useEffect, use } from 'react'
import { useNavigate } from 'react-router-dom';

const SEPOLIA_CHAIN_ID = '0xaa36a7'; // 11155111 in hex

export default function Dashboard() {
  const navigate = useNavigate();
  console.log("Dashboard component mounted");
  // console.log(window.ethereum.selectedAddress);
  const [account, setAccount] = useState(() => {
          return localStorage.getItem('ownerAddress') || (window.ethereum && window.ethereum.selectedAddress ? window.ethereum.selectedAddress : null)
  })
  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('')
  const [txHash, setTxHash] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [isSepoliaNetwork, setIsSepoliaNetwork] = useState(false)
  const [url, setUrl] = useState('');

  // Check if MetaMask is installed
  const isMetaMaskInstalled = () => {
    return typeof window.ethereum !== 'undefined' && window.ethereum.isMetaMask
  }

  // Connect to MetaMask
  const connectWallet = async () => {
    if (!isMetaMaskInstalled()) {
      setError('Please install MetaMask!')
      return
    }

    try {
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      })
      setAccount(accounts[0])
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  // Check if current network is Sepolia
  const checkNetwork = async () => {
    if (isMetaMaskInstalled()) {
      const chainId = await window.ethereum.request({ method: 'eth_chainId' });
      setIsSepoliaNetwork(chainId === SEPOLIA_CHAIN_ID);
    }
  }

  // Switch to Sepolia network
  const switchToSepolia = async () => {
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: SEPOLIA_CHAIN_ID }],
      });
      setIsSepoliaNetwork(true);
      setError('');
    } catch (err) {
      if (err.code === 4902) {
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [{
              chainId: SEPOLIA_CHAIN_ID,
              chainName: 'Sepolia Testnet',
              nativeCurrency: { name: 'SepoliaETH', symbol: 'ETH', decimals: 18 },
              rpcUrls: ['https://sepolia.infura.io/v3/'],
              blockExplorerUrls: ['https://sepolia.etherscan.io'],
            }],
          });
          setIsSepoliaNetwork(true);
        } catch (addError) {
          setError(addError.message);
        }
      } else {
        setError(err.message);
      }
    }
  }

  // Send ETH transaction
  const sendTransaction = async (e) => {
    e.preventDefault()
    setError('')
    setTxHash('')

    // if (!isSepoliaNetwork) {
    //   setError('Please switch to Sepolia network first')
    //   return
    // }

    if (!account) {
      setError('Please connect your wallet first')
      return
    }

    if (!recipient || !amount) {
      setError('Please enter recipient address and amount')
      return
    }

    // Validate Ethereum address
    if (!/^0x[a-fA-F0-9]{40}$/.test(recipient)) {
      setError('Invalid Ethereum address')
      return
    }

    setLoading(true)
    const amountInWei = parseUnits(amount, 18).toString();
    // debugger
    console.log("wallet type====:", localStorage.getItem('walletType'));
if(localStorage.getItem('walletProvider')=='metamask'){

  try {
    // Convert amount to Wei (1 ETH = 10^18 Wei)
    // const amountInWei = (parseFloat(amount) * 1e18).toString(16)
    // const amountInWei = ethers.utils.parseUnits(amount, 18).toString();

    const txParams = {
      from: account,
      to: recipient,
      value: '0x' + amountInWei,
    }

    console.log("Sending transaction with params:", txParams);
    console.log("function",window.renderMyWidget)
    console.log("function",window.exectueMetamaskTxn)
        const hash = await window.exectueMetamaskTxn('NONPAYABLE',localStorage.getItem('nativeToken'),[
{
  "name": "transfer",
  "type": "function",
  "stateMutability": "nonpayable",
  "inputs": [
    { "name": "to", "type": "address" },
    { "name": "value", "type": "uint256" }
  ],
  "outputs": [{ "type": "bool" }]
}
],'transfer',[
recipient,
amountInWei
]);

console.log("Transaction hash:", hash);


      // const hash = await window.ethereum.request({
      //   method: 'eth_sendTransaction',
      //   params: [txParams],
      // })

      setTxHash(hash.txHash? hash.txHash : hash.blockHash);
      setRecipient('')
      setAmount('')
      setUrl('https://sepolia.etherscan.io/tx/' + (hash.txHash ? hash.txHash : hash.blockHash));
  } catch (err) {
    console.log("Transaction error:", err);
    setError(err.message)
  } finally {
    setLoading(false)
  }
}else {
    try {

            const hash = await window.exectueMPCTokenTxn(
        localStorage.getItem('ownerAddress'),
        recipient,
        parseInt(amount),
        parseInt(localStorage.getItem('chainIdConfig')),
        localStorage.getItem('networkName'),
        localStorage.getItem('blockchainName'),
        localStorage.getItem('nativeToken'),
        localStorage.getItem('userShard'),
        localStorage.getItem('userIdentifier')
      );
      console.log("Transaction hash:", hash);
      setTxHash(hash.result.txHash);
      setUrl(()=>localStorage.getItem('networkName') === 'sepolia' ? 'https://sepolia.etherscan.io/tx/' + hash.result.txHash : 'https://sepolia.basescan.org//tx/' + hash.result.txHash);
      setRecipient('');
      setAmount('');
    } catch (err) {
      console.log("Transaction error:", err);
      setError(err.message)
    } finally {
      setLoading(false) 
}
  }
}

  // const executeMetaMaskTransaction=async(
  //   contractAddress,
  //   contractAbi,
  //   functionName,
  //   params,
  //   isPayable
  // )=> {
  //   if (!window.ethereum) {
  //     throw new Error("MetaMask is not installed");
  //   }

  //   try {
  //     await window.ethereum.request({ method: "eth_requestAccounts" });
  //     const provider = new BrowserProvider(window.ethereum);
  //     const signer = await provider.getSigner();
  //     const contract = new Contract(contractAddress, contractAbi, signer);

  //     const txOptions = {};
      
  //     if (isPayable) {
  //       txOptions.value = parseUnits("0.05", 18);
  //     }

  //     const tx = await contract[functionName](...params, txOptions);
  //     return await tx.wait();
  //   } catch (error) {
  //     const isUserRejected = error.code === "ACTION_REJECTED" || error.code === 4001;
      
  //     if (isUserRejected) {
  //       throw new Error("Transaction cancelled by user");
  //     }
      
  //     // Handle insufficient balance error
  //     if (error.reason && error.reason.includes("exceeds balance")) {
  //       throw new Error("Insufficient token balance. Please check your wallet balance.");
  //     }
      
  //     // Handle other revert reasons
  //     if (error.reason) {
  //       throw new Error(error.reason);
  //     }
      
  //     throw new Error(error.message || "Transaction failed");
  //   }
  // }

  // Listen for account changes
  useEffect(() => {
          console.log("Checking MetaMask installation");

    if (isMetaMaskInstalled()) {
          console.log("MetaMask is installed");
      window.ethereum.on('accountsChanged', (accounts) => {
          console.log("Accounts changed:", accounts);
        setAccount(accounts[0] || null)
      })
      window.ethereum.on('chainChanged', () => {
        checkNetwork();
      })
      checkNetwork();
    }
    setTimeout(() => {
// console.log("Setting initial account:", window.ethereum.selectedAddress);
          
if(window.ethereum && window.ethereum.selectedAddress){
console.log("Setting initial account:", window.ethereum.selectedAddress);
    setAccount(window.ethereum.selectedAddress);
}
    }, 1000);
  }, [])
  useEffect(() => {
          console.log("Account state changed:", account);
          }, [account])

  const handleLogout = async () => {
    // Disconnect MetaMask if connected
    if (window.ethereum && window.ethereum.isMetaMask) {
      try {
        // Revoke permissions to disconnect the wallet
        await window.ethereum.request({
          method: 'wallet_revokePermissions',
          params: [{ eth_accounts: {} }]
        });
      } catch (err) {
        console.log('Error disconnecting MetaMask:', err);
      }
    }
    
    localStorage.clear();
    setAccount(null);
    navigate('/apikey');
    window.location.reload();
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto', position: 'relative' }}>
      <button 
        onClick={handleLogout} 
        style={logoutButtonStyle}
      >
        Logout
      </button>
      <h1>Dashboard</h1>
      
      {!account ? (
        <button onClick={connectWallet} style={buttonStyle}>
         Loading...
        </button>
      ) : localStorage.getItem('walletProvider')=='metamask' && !isSepoliaNetwork ? (
        <div>
          <p style={{ wordBreak: 'break-all' }}>
            <strong>Connected:</strong> {account}
          </p>
          <p style={{ color: 'orange' }}>Please switch to Sepolia network to continue</p>
          <button onClick={switchToSepolia} style={buttonStyle}>
            Switch to Sepolia
          </button>
        </div>
      ) : (
        <div>
          <p style={{ wordBreak: 'break-all' }}>
            <strong>Connected:</strong> {account}
          </p>
          
          <form onSubmit={sendTransaction}>
            <div style={{ marginBottom: '15px' }}>
              <label>Recipient Address:</label>
              <input
                type="text"
                value={recipient}
                onChange={(e) => { setRecipient(e.target.value); setUrl('');setTxHash(''); }}
                placeholder="0x..."
                style={inputStyle}
              />
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label>Amount (ETH):</label>
              <input
                type="number"
                step="0.0001"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.01"
                style={inputStyle}
              />
            </div>
            
            <button type="submit" disabled={loading} style={buttonStyle}>
              {loading ? 'Sending...' : 'Send ETH'}
            </button>
          </form>
        </div>
      )}
      
      {error && (
        <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>
      )}
      
      {txHash && (
        <p style={{ color: 'green', marginTop: '10px', wordBreak: 'break-all' }}>
          Transaction sent! Hash: {txHash}
        </p>

      )}
        <br/>
      {url && (
        <p style={{ color: 'blue', marginTop: '10px', wordBreak: 'break-all' }}>
          View Transaction: <a href={url} target="_blank" rel="noopener noreferrer">{url}</a>
        </p>  
      )}
    </div>
  )
}

const buttonStyle = {
  padding: '10px 20px',
  fontSize: '16px',
  cursor: 'pointer',
  backgroundColor: '#f6851b',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
}

const inputStyle = {
  width: '100%',
  padding: '10px',
  fontSize: '14px',
  marginTop: '5px',
  borderRadius: '5px',
  border: '1px solid #ccc',
}

const logoutButtonStyle = {
  position: 'absolute',
  top: '20px',
  right: '20px',
  padding: '8px 16px',
  fontSize: '14px',
  cursor: 'pointer',
  backgroundColor: '#dc3545',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
}