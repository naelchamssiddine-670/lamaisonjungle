/***
 * Le composant 
 */

import CareScale from "./CareScale"

import styles from "../styles/Plantltem.module.css"


const PlantItem = ({id, cover, name, water, light}) => {
    const handleClick = (event) => {
        console.log("J'ai cliquer dans PlantItem: " , event);
    }
    return (
        <li key= {id} className={styles.lmjPlantItem} onClick={() => handleClick(name)}>
            <img className={styles.lmjPlantItemCover} src={cover} alt={`${name} cover`} />
            {name}

            <div>
                <CareScale careType ="water" scaleValue={water} />
                <CareScale careType="light" scaleValue={light} />
            </div>
        </li>
    )
}

export default PlantItem
