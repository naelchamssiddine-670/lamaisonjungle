/**
 * ShoppingList est un composant qui contient la liste des courses
 */

import styles from '../styles/Shopping.module.css'

import CareScale from './CareScale'

// Je crée une liste de plantes.
// Chaque objet représente une plante avec ses informations :
// name : le nom affiché à l'écran
// category : la catégorie de la plante
// id : un identifiant unique utilisé par React
// isBestSale : indique si la plante est une meilleure vente
// isSpecialOffer : indique si la plante est en offre spéciale
// water : niveau de besoin en eau de la plante
// light : niveau de besoin en lumière de la plante
// planList est un tableau qui contient toutes les plantes à afficher.
// Le composant ShoppingList va parcourir ce tableau avec map()
// pour créer automatiquement un élément HTML pour chaque plante.
const planList = [
    {
        name: 'majouwayi',
        category: 'classique',
        id: '1',
        isBestSale: false,
        isSpecialOffer: true,
        water: 1,
        light: 1

    },
    {
        name: 'féléké',
        category: 'classique',
        id: '2',
        isBestSale: true,
        isSpecialOffer: true,
        water: 2,
        light: 2
    },
    {
        name: 'mabawa',
        category: 'classique',
        id: '3',
        isBestSale: true,
        isSpecialOffer: true,
        water: 3,
        light: 3
    },
    {
        name: 'rohgayi',
        category: 'classique',
        id: '4',
        isBestSale: true,
        isSpecialOffer: true,
        water: 4,
        light: 4

    }

];




// Je crée mon composant ShoppingList.
// Son rôle est d'afficher la liste des plantes dans une balise <ul>.
const ShoppingList = () => {
    return (
        // className applique le style CSS venant du fichier Shopping.module.css.
        <ul className={styles.lmgPlantlist}>
            {
                // map() parcourt chaque élément du tableau planList.
                // Pour chaque plante, il crée un élément <li> affiché dans la liste.
                planList.map((plant, index) =>(
                    // key aide React à identifier chaque élément de la liste.
                    // Ici, on utilise plant.id car il est unique pour chaque plante.
                    <li key={plant.id} className={styles.lmgPlantitems}>
                        {plant.isBestSale ? <span>+++</span> : <span>---</span>}
                        {/* Affiche le nom de la plante. */}
                        {plant.name}<br></br>
                        {/*
                            Condition ternaire :
                            si plant.isBestSale vaut true, on affiche +++🐺
                            sinon, on affiche ---👽
                        */}
                        {plant.isSpecialOffer ? <span className={styles.lmjSales}>solde</span> : <span></span>}

                        {/* Affiche l'échelle du besoin en lumière de la plante. */}
                        <CareScale careType="light" scaleValue={plant.light}></CareScale>
                        {/* Affiche l'échelle du besoin en eau de la plante. */}
                        <CareScale careType="water" scaleValue={plant.water}></CareScale>
                    </li>
                )
            )
            }
        </ul>
    )
}

export default ShoppingList
