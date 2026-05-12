// J'importe le fichier CSS module pour styliser ce composant.
// Pour l'utiliser, il faudra ajouter par exemple className={styles.nomDeClasse}.
import styles from '../styles/QuestionForm.module.css'

// useState permet de creer une valeur qui peut changer dans le composant.
import { useState } from 'react'

// Je declare mon composant React QuestionForm.
const QuestionForm = () => {
    // inputValue contient le texte affiche dans le textarea.
    // setInputValue permet de modifier ce texte quand l'utilisateur tape.
    const [inputValue, setInputValue] = useState('Tapez votre texte ici')

    const checkValue = (value) => {
        // Logique de vérification de la valeur
        if (!value.includes('p')) {
            // Si la valeur ne contient pas la lettre "p", on met à jour inputValue.
            setInputValue(value)
        }
    }


    // Cette fonction est prevue pour etre executee a l'envoi d'un formulaire.
    const handleSubmit = (e) => {
        // preventDefault empeche le rechargement automatique de la page.
        e.preventDefault()

        // Cette ligne affiche la valeur du champ qui a le name "my_input".
        // Attention : dans le JSX actuel, aucun champ ne porte encore ce name.
        alert(e.target['my_input'].value)
    }

    // Le return contient ce que le composant affiche a l'ecran.
    return (
        <form className={styles.questionForm} onSubmit={handleSubmit}>
            <textarea
                name="my_input"
                // La valeur du textarea vient de l'etat inputValue.
                value={inputValue}
                // A chaque frappe, on met a jour inputValue avec le nouveau texte.
                onChange={(e) => checkValue(e.target.value)}
            />

            <button type="submit">Cliquez</button>
        </form>
    )

}

// J'exporte le composant pour pouvoir l'utiliser dans App.jsx.
export default QuestionForm
