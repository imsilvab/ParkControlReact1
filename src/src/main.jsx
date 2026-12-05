import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ParkingProvider } from './context/ParkingContext'
import App from './App'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ParkingProvider><App /></ParkingProvider>
    </BrowserRouter>
  </React.StrictMode>
)
