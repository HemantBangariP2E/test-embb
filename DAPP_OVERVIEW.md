# Crypto Wallet DApp - Overview

## What is This DApp?

This is a **Cryptocurrency Wallet Management DApp** that allows users to:

1. **Connect Multiple Wallet Types**
   - MetaMask wallet (traditional Web3 wallet)
   - MPC (Multi-Party Computation) wallet via Kalp SDK
   - Secure wallet management with API key authentication

2. **Send Cryptocurrency Transactions**
   - Send ETH and tokens
   - Support for multiple blockchain networks (Sepolia Testnet, Base Sepolia)
   - Real-time transaction tracking with blockchain explorer links

3. **Modern User Interface**
   - Clean, professional dashboard design
   - Real-time wallet status indicators
   - Transaction history and status updates
   - Responsive design for mobile and desktop

## Key Features

### 🔐 Wallet Connection
- Connect MetaMask wallet
- Connect MPC wallet (via Kalp SDK)
- Automatic wallet detection
- Network switching (Sepolia Testnet)

### 💸 Transaction Management
- Send ETH/tokens to any address
- Input validation for addresses and amounts
- Transaction status tracking
- Direct links to blockchain explorers (Etherscan, Basescan)

### 🎨 User Experience
- Modern gradient UI design
- Loading states and animations
- Error handling with clear messages
- Success confirmations
- Responsive mobile-friendly layout

## Where Can You Use This DApp?

### 1. **Development & Testing**
- **Sepolia Testnet**: Test transactions without using real money
- **Base Sepolia**: Test on Base Layer 2 network
- Perfect for developers testing smart contracts and dApps

### 2. **Educational Purposes**
- Learn how Web3 wallets work
- Understand blockchain transactions
- Practice sending crypto safely on testnets

### 3. **Business Applications**
- **Payment Processing**: Integrate crypto payments into your application
- **Wallet Management**: Manage multiple wallets from one interface
- **Transaction Automation**: Build automated payment systems
- **Multi-signature Wallets**: Use MPC wallets for enhanced security

### 4. **Integration Use Cases**
- **E-commerce Platforms**: Accept crypto payments
- **Gaming Platforms**: In-game currency transactions
- **DeFi Applications**: Connect to DeFi protocols
- **NFT Marketplaces**: Handle NFT transactions
- **DAO Governance**: Manage treasury transactions

### 5. **Production Deployment**
Once configured for mainnet:
- **Ethereum Mainnet**: Real ETH transactions
- **Base Mainnet**: Layer 2 transactions
- **Other EVM Networks**: Polygon, Arbitrum, Optimism, etc.

## Technical Stack

- **Frontend**: React.js with modern hooks
- **Web3**: Ethers.js v6 for blockchain interactions
- **Routing**: React Router for navigation
- **Styling**: Modern CSS with gradients and animations
- **Wallet SDK**: Kalp Wallet SDK integration
- **Blockchain**: Ethereum-compatible networks

## How to Use

### Step 1: Setup
1. Enter your API key (Kalp SDK API key)
2. Enter native token address
3. Navigate to login page

### Step 2: Connect Wallet
1. Click "Connect Wallet"
2. Choose MetaMask or MPC wallet
3. Approve connection

### Step 3: Send Transactions
1. Enter recipient address (0x...)
2. Enter amount in ETH
3. Click "Send ETH"
4. Approve transaction in wallet
5. View transaction on blockchain explorer

## Current Network Support

- ✅ **Sepolia Testnet** (Ethereum testnet)
- ✅ **Base Sepolia** (Base Layer 2 testnet)
- 🔄 Can be extended to mainnet and other networks

## Security Features

- API key authentication
- Wallet connection validation
- Address format validation
- Transaction confirmation required
- Secure localStorage for session management

## Future Enhancements

- Multi-token support
- Transaction history
- Wallet balance display
- Gas price estimation
- Batch transactions
- QR code scanning for addresses
- Contact list for frequent recipients

## Deployment Options

1. **Vercel**: Easy React deployment
2. **Netlify**: Static site hosting
3. **GitHub Pages**: Free hosting
4. **AWS S3 + CloudFront**: Enterprise hosting
5. **IPFS**: Decentralized hosting

## API Integration

This DApp integrates with:
- **Kalp Wallet SDK**: For MPC wallet functionality
- **MetaMask**: For traditional wallet connections
- **Etherscan API**: For transaction verification
- **Blockchain RPC**: For network interactions

---

**Note**: Currently configured for testnet use. Switch to mainnet configuration for production use with real funds.

