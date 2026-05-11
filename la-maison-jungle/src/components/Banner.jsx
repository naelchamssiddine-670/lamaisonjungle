/**
 * Banner est le composant pour presenter la banniere.
 */

import styles from '../styles/Banner.module.css'

const Banner = ({children}) => {
    return (
        <div className={styles.banner}>
            {children}
        </div>
    )
}

export default Banner
