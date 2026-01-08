import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Page1 from './components/Page1.jsx'
import Increment from './components/Increment.jsx'
import Decrement from './components/Decrement.jsx'
import IncrementDecrement from './components/IncrementDecrement.jsx'
import Login from './components/Login.jsx'
import Header from './components/Header.jsx'
import HomePage from './components/HomePage.jsx'
import Footer from './components/Footer.jsx'
import ArithmeticOperations from './components/ArithmeticOperations.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ArithmeticOperations></ArithmeticOperations>
  </StrictMode>
)
