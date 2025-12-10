import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import "remixicon/fonts/remixicon.css";
import { ToastContainer } from 'react-toastify'
import "react-toastify/dist/ReactToastify.css";

createRoot(document.getElementById('root')).render(

    <StrictMode>
        <BrowserRouter>
            <ToastContainer
                position="top-right"
                autoClose={3000}

                theme='dark'
                style={{ zIndex: 999999 }}
                toastStyle={{
                    backgroundColor: "rgba(20,184,166,0.8)",
                    color: "white",
                    backdropFilter: "blur(6px)",
                    boxShadow: "0 0 20px rgba(212,175,55,0.8)",
                }} />
            <App />
        </BrowserRouter>
    </StrictMode>
)
