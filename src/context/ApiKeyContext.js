import React, { createContext, useContext, useState, useEffect } from 'react';

const ApiKeyContext = createContext();

export const ApiKeyProvider = ({ children }) => {
  const [apiKey, setApiKey] = useState('');

  useEffect(() => {
    const storedKey = localStorage.getItem('apiKey');
    if (storedKey) {
      setApiKey(storedKey);
    }
  }, []);

  const saveApiKey = (key) => {
    localStorage.setItem('apiKey', key);
    setApiKey(key);
  };

  const clearApiKey = () => {
    localStorage.removeItem('apiKey');
    setApiKey('');
  };

  return (
    <ApiKeyContext.Provider value={{ apiKey, saveApiKey, clearApiKey }}>
      {children}
    </ApiKeyContext.Provider>
  );
};

export const useApiKey = () => {
  const context = useContext(ApiKeyContext);
  if (!context) {
    throw new Error('useApiKey must be used within an ApiKeyProvider');
  }
  return context;
};
