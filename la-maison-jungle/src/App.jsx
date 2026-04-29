import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

// J'importe le composant Banner.jsx
import Banner from './components/Banner'

// J'importe le composants Cart.jsx
import Cart from './components/Cart'

// Je déclaration le composant principal de l'application
function App() {

  // Le composant va retourne ce qui sera affiché à l'écran
  return (
    <>
       {/* Affichage du composant Banner */}
      <Banner />

      {/* Affichage du composant Cart */}
      <Cart />
    </>
  )
}

// Il l’export le composant App pour pouvoir l'utiliser ailleurs (ex: index.js)
export default App
