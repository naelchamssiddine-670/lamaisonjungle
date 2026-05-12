import './App.css'

// J'importe le composant Banner.jsx
import Banner from './components/Banner'

// J'importe le composants Cart.jsx
import Cart from './components/Cart'

import ShoppingList from './components/ShoppingList'

import QuestionForm from './components/QuestionForm'

import logo from './assets/nico-ruge.jpg'

import styles from './styles/Banner.module.css'

import Footer from './components/Footer'

// Je déclaration le composant principal de l'application
function App() {

  // Le composant va retourne ce qui sera affiché à l'écran
  return (
    <>
       {/* Affichage du composant Banner */}
      <Banner>
        <img src={logo} alt="Logo de la maison" className={styles.logo}/>
      </Banner>

      {/* Affichage du composant Cart */}
      <Cart />

      {/* Affichage du composant ShoppingList */}
      <ShoppingList />

      {/* Affichage du formulaire */}
      <QuestionForm />
      {/* Affichage du composant Footer */}
      <Footer />
    </>
  )
}

// Il l’export le composant App pour pouvoir l'utiliser ailleurs (ex: index.js)
export default App
