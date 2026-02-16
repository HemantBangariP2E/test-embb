import React, { useEffect, useRef } from 'react'

export default function Login() {
 const scriptLoaded = useRef(false);

 useEffect(() => {
    if (scriptLoaded.current) return;
    scriptLoaded.current = true;

    if (document.querySelector('script[src="http://localhost:3001/my-widget.js"]')) {
      return;
    }

    const script = document.createElement("script");
    script.src = "https://localhost:3001/my-widget.js";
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
        console.error("SDK not loaded yet");
      }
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
