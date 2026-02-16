import React, { useState, useEffect } from 'react';
import { useApiKey } from './context/ApiKeyContext';
import { Navigate, useNavigate } from 'react-router-dom';

const APIKey = () => {
  const { apiKey, saveApiKey, clearApiKey } = useApiKey();
  const [inputKey, setInputKey] = useState('');
  const [nativeToken, setNativeToken] = useState('');
  const [storedNativeToken, setStoredNativeToken] = useState('');
  const navigate = useNavigate();

  // Load native token from localStorage on mount
  useEffect(() => {
    const savedToken = localStorage.getItem('nativeToken');
    if (savedToken) {
      setStoredNativeToken(savedToken);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputKey.trim() && nativeToken.trim()) {
      saveApiKey(inputKey.trim());
      localStorage.setItem('nativeToken', nativeToken.trim());
      setInputKey('');
      setNativeToken('');
      window.location.href = '/login';
    }
  };

  const handleClear = () => {
    clearApiKey();
    localStorage.removeItem('nativeToken');
    setStoredNativeToken('');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>API Key Settings</h2>
      
      {apiKey && storedNativeToken ? (
        <div>
          <p>API Key is set: {apiKey.substring(0, 8)}...</p>
          <p>Native Token is set: {storedNativeToken.substring(0, 8)}...</p>
          <button onClick={handleClear}>Clear All Keys</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '10px' }}>
            <label htmlFor="apiKey">Enter API Key: <span style={{ color: 'red' }}>*</span></label>
            <input
              type="password"
              id="apiKey"
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value)}
              placeholder="Enter your API key"
              style={{ width: '100%', padding: '8px', marginTop: '5px' }}
              required
            />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label htmlFor="nativeToken">Enter Native Token: <span style={{ color: 'red' }}>*</span></label>
            <input
              type="password"
              id="nativeToken"
              value={nativeToken}
              onChange={(e) => setNativeToken(e.target.value)}
              placeholder="Enter your native token"
              style={{ width: '100%', padding: '8px', marginTop: '5px' }}
              required
            />
          </div>
          <button type="submit">Save</button>
        </form>
      )}
    </div>
  );
};

export default APIKey;
