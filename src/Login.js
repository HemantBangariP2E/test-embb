import React, { useEffect, useRef } from 'react'

export default function Login() {
 const scriptLoaded = useRef(false);

 useEffect(() => {
    if (scriptLoaded.current) return;
    scriptLoaded.current = true;

    const scriptUrl = "http://localhost:3001/my-widget.js";
    
    if (document.querySelector(`script[src="${scriptUrl}"]`)) {
      return;
    }

    const script = document.createElement("script");
    script.src = scriptUrl;
    script.async = true;
    
    script.onload = () => {
      if (window.renderMyWidget) {
        console.log("Rendering Widget");
        window.renderMyWidget(
          "kalp-wallet-container",
          localStorage.getItem('apiKey'), // Replace with your API key
          "/dashboard" // Replace with your redirect URL
        );
      } else {
        console.warn("SDK not loaded yet - widget functions may not be available");
      }
    };
    
    script.onerror = () => {
      console.warn("Failed to load widget script from", scriptUrl, "- Widget may not be available");
      // Don't show error to user, just log it
    };
    
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <div id='kalp-wallet-container'></div>
  );
}
