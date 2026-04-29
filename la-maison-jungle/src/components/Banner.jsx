/**
 * Banner est le composant pour présenter la bannière( la barre de navigation)
 * Le composant Banner retourne un message codé en HTML 
 */

// J'importe le fichier Banner.css appliqué au composant Banner.jsx
import styles from '../styles/Banner.module.css'
// J'importe le logo
import logo from '../assets/nico-ruge.jpg'



const Banner = () => {
    // Je cree une variable qui contient le texte du titre de ma banniere.
    const title = "Bienvenue à la maison"



    // Le return permet d'afficher le contenu HTML/JSX de mon composant.
    return (
        // Cette div est le bloc principal de la banniere.
        <div className= {styles.banner}>
            {/* Cette balise img affiche l'image du logo importee plus haut. */}
            <img src={logo} alt="Logo de la maison"
            className={styles.logo}/>

            {/* Cette balise h1 affiche le titre contenu dans la variable title. */}
            <h1 className={styles.title}>{title}</h1>

        </div>
    )
}

/**
 * J'exporte le composant Banner en utilisant les mots-clés 
 * export default suivi du nom du composant
 */
export default Banner 
