/**
 * ShoppingList est un composant qui contient la liste des courses
 */

import styles from '../styles/Shopping.module.css'

import PlantItem from './Plantltem'

import majiwayi from '../assets/jakub-jpg.jpg'
import feleke from '../assets/annie-unsplash.jpg'
import mabawa from '../assets/chad-unsplash.jpg'
import rohgayi from '../assets/the-unsplash.jpg'

// Je cree une liste de plantes.
const planList = [
    {
        name: 'majouwayi',
        category: 'classique',
        id: '1',
        isBestSale: false,
        isSpecialOffer: true,
        water: 1,
        light: 1,
        cover: majiwayi
    },
    {
        name: 'feleke',
        category: 'classique',
        id: '2',
        isBestSale: true,
        isSpecialOffer: true,
        water: 2,
        light: 2,
        cover: feleke
    },
    {
        name: 'mabawa',
        category: 'classique',
        id: '3',
        isBestSale: true,
        isSpecialOffer: true,
        water: 3,
        light: 3,
        cover: mabawa
    },
    {
        name: 'rohgayi',
        category: 'classique',
        id: '4',
        isBestSale: true,
        isSpecialOffer: true,
        water: 4,
        light: 4,
        cover: rohgayi
    }
];

// Je cree mon composant ShoppingList.
const ShoppingList = () => {
    return (
        <ul className={styles.lmpgPlantlist}>
            {planList.map(({id, name, cover, water, light}) => (
                <PlantItem
                    key={id}
                    id={id}
                    name={name}
                    cover={cover}
                    water={water}
                    light={light}
                />
            ))}
        </ul>
    )
}

export default ShoppingList
