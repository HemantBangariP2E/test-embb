import logo from './logo.svg';
import './App.css';
import { useEffect, useRef } from 'react';
import { Navigate, redirect, Route, Routes } from "react-router"

import Login from './Login';
import Dashboard from './Dashboard';
import Game from './Game';
import APIKey from './APIkey';
function App() {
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

 return !localStorage.getItem('apiKey') ?<Routes>
       
        <Route path="/api" element={<APIKey />} />
        <Route path="*" element={<Navigate to="/api" replace />} />


        {/* <Route path="/contact" element={<Contact />} /> */}
      </Routes>: <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Game />} />
        <Route path="/game" element={<Game />} />
        <Route path="/api" element={<Game />} />

        {/* <Route path="/contact" element={<Contact />} /> */}
      </Routes>
  

 

}

export default App;
