

// useState permet de creer une valeur qui peut changer dans le composant.
import { useState } from 'react'

import '../styles/Footer.module.css'

// Footer est le composant qui affiche le bas de page de l'application.
const Footer = () => {
    // inputValue contient le texte tape dans le champ email.
    // setInputValue permet de modifier cette valeur.
    const [inputValue, setInputValue] = useState('')

    // Cette fonction est appelee a chaque fois que l'utilisateur tape dans l'input.
    const handleinput = (e) => {
        // On recupere la nouvelle valeur de l'input et on la stocke dans inputValue.
        setInputValue(e.target.value)

    }

    // Cette fonction est appelee quand l'utilisateur quitte le champ email.
    const handleBlur = () => {
        // Si l'email ne contient pas "@", on affiche un message d'erreur.
        if (!inputValue.includes('@')) {
            alert('Veuillez entrer une adresse email valide. Il manque un @ dans votre adresse email.')
        }
    }

    // Le return contient le JSX affiche par le composant.
    return (
        <footer className="lmj-footer">
            <div className="lmj-footer-elem">
                Pour les passionnés de mabawa, féléké et rohgayi 🍗🌿🍅
            </div>
            <div className="lmj-footer-elem">
                Laissez-nous votre email:
            </div>
            <input
            // Texte affiche dans le champ quand il est vide.
            placeholder="Entrez votre email"
            // La valeur de l'input est controlee par inputValue.
            value={inputValue}
            // A chaque changement, handleinput met a jour inputValue.
            onChange={handleinput}
            // Quand on quitte le champ, handleBlur verifie l'adresse email.
            onBlur={handleBlur}
            />
        </footer>

    )

}

// On exporte Footer pour pouvoir l'importer dans App.jsx.
export default Footer
