/**
 * Le composant Cart représente le panier de courses.
 */

import styles from '../styles/Cart.module.css'

// useState permet de creer une valeur qui peut changer dans le composant.
import { useState } from 'react'

const Cart = () => {
    const majouwayi = 10
    const féléké = 1
    const mabawa = 30
    const [cart, updateCart] = useState(0)
    const [open, setOpen] = useState(false)


    return open ? (
        <div className={styles.cart}>
            <button className={styles.lmjCartToogleButton} onClick={() => setOpen(false)}>
                Fermer
            </button>
            <h2>Panier:</h2>
            <div>
                Majouwayi: {majouwayi}€

                <button 
                    className={styles.addButton}
                    onClick={() => updateCart(cart + 1)}>Ajouter
                </button>
            </div>

            <p>Total : {majouwayi * cart} €</p>
            <button onClick={() => updateCart(0)}>Vider le panier</button>

        </div>
    ) : (
        <div className={styles.lmjcartClosed}>
            <button className={styles.lmjCartToogleButton} onClick={() => setOpen(true)}>
                Ouvrir
            </button>
        </div>
    )
}

export default Cart
