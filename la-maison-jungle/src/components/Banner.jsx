/**
 * Banner est le composant pour présenter la bannière( la barre de navigation)
 * Le composant Banner retourne un message codé en HTML 
 */

// J'importe le fichier Banner.css appliqué au composant Banner.jsx
import '../styles/Banner.css'
// J'importe le logo
import logo from '../assets/nico-ruge.jpg'



const Banner = () => {
    const title = "Bienvenue à la maison"



    return (
        <div className= "banner">
            <img src={logo} alt="Logo de la maison"className='banner-logo'/>
            <h1 className="banner-title">{title}</h1>

        </div>
    )
}

/**
 * J'exporte le composant Banner en utilisant les mots-clés 
 * export default suivi du nom du composant
 */
export default Banner 