'use client';

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function useApiKey() {
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Get API key from session storage
    const storedApiKey = sessionStorage.getItem('widgetApiKey');
    
    if (!storedApiKey) {
      // Redirect to API key page if not found
      navigate('/api-key');
    } else {
      setApiKey(storedApiKey);
    }
    
    setIsLoading(false);
  }, [navigate]);

  return { apiKey, isLoading };
}
