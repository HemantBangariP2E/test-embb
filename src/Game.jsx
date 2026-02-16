import { parseUnits } from 'ethers';
import React, { useState, useEffect } from 'react';
import './Game.css';

const SEPOLIA_CHAIN_ID = '0xaa36a7';

export default function Game() {
  const [account, setAccount] = useState(() => {
    return localStorage.getItem('ownerAddress') || (window.ethereum && window.ethereum.selectedAddress ? window.ethereum.selectedAddress : null);
  });
  const [betAmount, setBetAmount] = useState('0.001');
  const [selectedNumber, setSelectedNumber] = useState(null);
  const [diceResult, setDiceResult] = useState(null);
  const [isRolling, setIsRolling] = useState(false);
  const [gameStatus, setGameStatus] = useState(''); // 'win', 'lose', ''
  const [txHash, setTxHash] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [gameHistory, setGameHistory] = useState([]);
  const [stats, setStats] = useState({ wins: 0, losses: 0, totalWon: 0, totalLost: 0 });

  const diceNumbers = [1, 2, 3, 4, 5, 6];

  // Load game history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('gameHistory');
    const savedStats = localStorage.getItem('gameStats');
    if (savedHistory) {
      setGameHistory(JSON.parse(savedHistory));
    }
    if (savedStats) {
      setStats(JSON.parse(savedStats));
    }
  }, []);

  // Check if MetaMask is installed
  const isMetaMaskInstalled = () => {
    return typeof window.ethereum !== 'undefined' && window.ethereum.isMetaMask;
  };

  // Connect wallet
  const connectWallet = async () => {
    if (!isMetaMaskInstalled()) {
      setError('Please install MetaMask!');
      return;
    }

    try {
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      });
      setAccount(accounts[0]);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  // Roll dice animation
  const rollDice = () => {
    setIsRolling(true);
    setDiceResult(null);
    setGameStatus('');
    
    // Animate dice rolling
    let rollCount = 0;
    const rollInterval = setInterval(() => {
      setDiceResult(Math.floor(Math.random() * 6) + 1);
      rollCount++;
      if (rollCount > 10) {
        clearInterval(rollInterval);
        setIsRolling(false);
        // Final result
        const finalResult = Math.floor(Math.random() * 6) + 1;
        setDiceResult(finalResult);
        checkWin(finalResult);
      }
    }, 100);
  };

  // Check if player won
  const checkWin = (result) => {
    if (result === selectedNumber) {
      setGameStatus('win');
      const winAmount = parseFloat(betAmount) * 5; // 5x multiplier
      updateStats(true, winAmount, betAmount);
      addToHistory(true, result, betAmount, winAmount);
    } else {
      setGameStatus('lose');
      updateStats(false, 0, betAmount);
      addToHistory(false, result, betAmount, 0);
    }
  };

  // Update statistics
  const updateStats = (won, winAmount, betAmount) => {
    const newStats = { ...stats };
    if (won) {
      newStats.wins += 1;
      newStats.totalWon += winAmount;
    } else {
      newStats.losses += 1;
      newStats.totalLost += parseFloat(betAmount);
    }
    setStats(newStats);
    localStorage.setItem('gameStats', JSON.stringify(newStats));
  };

  // Add to game history
  const addToHistory = (won, result, betAmount, winAmount) => {
    const historyEntry = {
      id: Date.now(),
      timestamp: new Date().toLocaleString(),
      won,
      result,
      betAmount,
      winAmount,
      selectedNumber
    };
    const newHistory = [historyEntry, ...gameHistory].slice(0, 10); // Keep last 10
    setGameHistory(newHistory);
    localStorage.setItem('gameHistory', JSON.stringify(newHistory));
  };

  // Play game with transaction
  const playGame = async () => {
    if (!account) {
      setError('Please connect your wallet first');
      return;
    }

    if (!selectedNumber) {
      setError('Please select a number first');
      return;
    }

    if (!betAmount || parseFloat(betAmount) <= 0) {
      setError('Please enter a valid bet amount');
      return;
    }

    setError('');
    setLoading(true);
    setTxHash('');

    try {
      // Check if wallet functions are available, otherwise use demo mode
      const hasWalletFunctions = window.exectueMetamaskTxn || window.exectueMPCTokenTxn;
      
      if (hasWalletFunctions) {
        const amountInWei = parseUnits(betAmount, 18).toString();
        
        if (localStorage.getItem('walletProvider') === 'metamask' && window.exectueMetamaskTxn) {
          const hash = await window.exectueMetamaskTxn(
            'NONPAYABLE',
            localStorage.getItem('nativeToken'),
            [{
              "name": "transfer",
              "type": "function",
              "stateMutability": "nonpayable",
              "inputs": [
                { "name": "to", "type": "address" },
                { "name": "value", "type": "uint256" }
              ],
              "outputs": [{ "type": "bool" }]
            }],
            'transfer',
            [
              '0x0000000000000000000000000000000000000000', // Game contract address
              amountInWei
            ]
          );

          setTxHash(hash.txHash || hash.blockHash || 'Demo Mode');
          
          // Roll dice after transaction
          setTimeout(() => {
            rollDice();
          }, 1000);
        } else if (window.exectueMPCTokenTxn) {
          const hash = await window.exectueMPCTokenTxn(
            localStorage.getItem('ownerAddress'),
            '0x0000000000000000000000000000000000000000', // Game contract
            parseInt(betAmount),
            parseInt(localStorage.getItem('chainIdConfig')),
            localStorage.getItem('networkName'),
            localStorage.getItem('blockchainName'),
            localStorage.getItem('nativeToken'),
            localStorage.getItem('userShard'),
            localStorage.getItem('userIdentifier')
          );

          setTxHash(hash.result?.txHash || 'Demo Mode');
          
          setTimeout(() => {
            rollDice();
          }, 1000);
        } else {
          // Demo mode - no actual transaction
          setTxHash('Demo Mode - No Transaction');
          setTimeout(() => {
            rollDice();
          }, 500);
        }
      } else {
        // Demo mode - no wallet functions available
        setTxHash('Demo Mode - No Transaction');
        setTimeout(() => {
          rollDice();
        }, 500);
      }
    } catch (err) {
      console.log("Transaction error:", err);
      // Even if transaction fails, allow demo play
      setTxHash('Demo Mode - Transaction Failed');
      setTimeout(() => {
        rollDice();
      }, 500);
    } finally {
      setLoading(false);
    }
  };

  // Listen for account changes
  useEffect(() => {
    if (isMetaMaskInstalled()) {
      window.ethereum.on('accountsChanged', (accounts) => {
        setAccount(accounts[0] || null);
      });
    }
    setTimeout(() => {
      if (window.ethereum && window.ethereum.selectedAddress) {
        setAccount(window.ethereum.selectedAddress);
      }
    }, 1000);
  }, []);

  return (
    <div className="game-container">
      <div className="game-header">
        <h1 className="game-title">🎲 Lucky Dice Game</h1>
        <p className="game-subtitle">Pick a number, place your bet, and roll the dice!</p>
      </div>

      {!account ? (
        <div className="wallet-card">
          <div className="wallet-icon">🔐</div>
          <h2>Connect Your Wallet</h2>
          <p className="wallet-description">Connect your wallet to start playing</p>
          <button onClick={connectWallet} className="connect-button">
            <span className="button-icon">🔗</span>
            Connect Wallet
          </button>
        </div>
      ) : (
        <div className="game-content">
          <div className="wallet-status">
            <div className="status-indicator connected"></div>
            <div className="wallet-info">
              <h3>Wallet Connected</h3>
              <p className="wallet-address">{account}</p>
            </div>
          </div>

          <div className="game-board">
            <div className="bet-section">
              <h3 className="section-title">Place Your Bet</h3>
              <div className="bet-amount-input">
                <label>Bet Amount (ETH):</label>
                <input
                  type="number"
                  step="0.001"
                  min="0.001"
                  value={betAmount}
                  onChange={(e) => setBetAmount(e.target.value)}
                  placeholder="0.001"
                  className="bet-input"
                />
              </div>
            </div>

            <div className="number-selection">
              <h3 className="section-title">Select Your Number</h3>
              <div className="dice-numbers">
                {diceNumbers.map((num) => (
                  <button
                    key={num}
                    onClick={() => {
                      setSelectedNumber(num);
                      setGameStatus('');
                      setDiceResult(null);
                    }}
                    className={`dice-number-btn ${selectedNumber === num ? 'selected' : ''}`}
                    disabled={isRolling || loading}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            <div className="dice-display">
              <div className={`dice ${isRolling ? 'rolling' : ''} ${gameStatus}`}>
                {diceResult ? (
                  <span className="dice-value">{diceResult}</span>
                ) : (
                  <span className="dice-placeholder">?</span>
                )}
              </div>
              {selectedNumber && (
                <p className="selected-info">You selected: <strong>{selectedNumber}</strong></p>
              )}
            </div>

            <button
              onClick={playGame}
              disabled={!selectedNumber || isRolling || loading || !betAmount}
              className={`play-button ${loading || isRolling ? 'loading' : ''}`}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Processing...
                </>
              ) : isRolling ? (
                <>
                  <span className="spinner"></span>
                  Rolling...
                </>
              ) : (
                <>
                  <span className="button-icon">🎲</span>
                  Roll Dice & Bet {betAmount} ETH
                </>
              )}
            </button>

            {gameStatus === 'win' && (
              <div className="result-message win">
                <span className="result-icon">🎉</span>
                <div>
                  <h3>You Won!</h3>
                  <p>You won {parseFloat(betAmount) * 5} ETH!</p>
                </div>
              </div>
            )}

            {gameStatus === 'lose' && (
              <div className="result-message lose">
                <span className="result-icon">😔</span>
                <div>
                  <h3>You Lost</h3>
                  <p>Better luck next time!</p>
                </div>
              </div>
            )}
          </div>

          <div className="game-stats">
            <h3 className="section-title">Your Stats</h3>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-value">{stats.wins}</div>
                <div className="stat-label">Wins</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{stats.losses}</div>
                <div className="stat-label">Losses</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{stats.totalWon.toFixed(4)}</div>
                <div className="stat-label">Total Won (ETH)</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{stats.totalLost.toFixed(4)}</div>
                <div className="stat-label">Total Lost (ETH)</div>
              </div>
            </div>
          </div>

          {gameHistory.length > 0 && (
            <div className="game-history">
              <h3 className="section-title">Recent Games</h3>
              <div className="history-list">
                {gameHistory.map((game) => (
                  <div key={game.id} className={`history-item ${game.won ? 'win' : 'lose'}`}>
                    <div className="history-result">
                      <span className="history-icon">{game.won ? '✅' : '❌'}</span>
                      <div>
                        <div className="history-main">
                          {game.won ? 'Won' : 'Lost'} - Rolled: {game.result} (Selected: {game.selectedNumber})
                        </div>
                        <div className="history-details">
                          Bet: {game.betAmount} ETH
                          {game.won && ` | Won: ${game.winAmount} ETH`}
                        </div>
                      </div>
                    </div>
                    <div className="history-time">{game.timestamp}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {error && (
        <div className="alert-message error">
          <span className="alert-icon">❌</span>
          <p>{error}</p>
        </div>
      )}

      {txHash && (
        <div className="transaction-info">
          <p className="tx-label">Transaction Hash:</p>
          <p className="tx-hash">{txHash}</p>
        </div>
      )}
    </div>
  );
}

