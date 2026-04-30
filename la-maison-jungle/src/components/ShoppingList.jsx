/**
 * ShoppingList est un composant qui contient la liste des courses
 */

import styles from '../styles/Shopping.module.css'

// Je crée une liste de fleurs, Par la suite, j'utiliserai la liste pour renvoyer des fleurs depuis le composants ShoppingList.
const planList = [
    {
        name: 'majouwayi',
        category: 'classique',
        id: '1',
        isBestSale: false,
        isSpecialOffer: true
    },
    {
        name: 'féléké',
        category: 'classique',
        id: '2',
        isBestSale: true,
        isSpecialOffer: true
    },
    {
        name: 'mabawa',
        category: 'classique',
        id: '3',
        isBestSale: true,
        isSpecialOffer: true
    },
    {
        name: 'rohgayi',
        category: 'classique',
        id: '4',
        isBestSale: true,
        isSpecialOffer: true
    }

];




// je crée mon composant ShoppingList qui renvoie une liste d'achats
const ShoppingList = () => {
    return (
        <ul className={styles.Imgplantlist}>
            {
                planList.map((plant) =>(
                    <li key={plant.id} className={styles.Imgplantitems}>
                        {plant.name}
                        {plant.isBestSale ? <span>+++🐺</span> : <span>---👽</span>}
                        {plant.name}
                    </li>
                )
            )
            }
        </ul>
    )
}

export default ShoppingList