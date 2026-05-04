/**
 * Banner est le composant pour présenter la bannière( la barre de navigation)
 * Le composant Banner retourne un message codé en HTML 
 */

// J'importe le fichier Banner.css appliqué au composant Banner.jsx
import styles from '../styles/Banner.module.css'
// J'importe le logo
import logo from '../assets/nico-ruge.jpg'



const Banner = ({children}) => {
    // Je cree une variable qui contient le texte du titre de ma banniere.
    const title = "Bienvenue à la maison"



    // Le return permet d'afficher le contenu HTML/JSX de mon composant.
    return (
        // Cette div est le bloc principal de la banniere.
        <div className= {styles.banner}>
            {children}

        </div>
    )
}

/**
 * J'exporte le composant Banner en utilisant les mots-clés 
 * export default suivi du nom du composant
 */
export default Banner 
