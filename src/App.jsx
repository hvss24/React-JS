import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ProductList from './ProductList.jsx';
import Hello from './Hello.jsx';

function App() {

  return (
    <>
    <Hello name = "Harshvardhan Singh Sisodiya" textColor = "red"/>
    <Hello name = "Ayush Pandey" textColor = "Yellow"/>
    </>
  )
}

export default App;
