/**
 * Le composant Cart représente le panier de courses.
 */

import styles from '../styles/Cart.module.css'

const Cart = () => {
    const majouwayi = 10
    const féléké = 1
    const mabawa = 30


    return (
        <div className={styles.cart}>
            <h2>Panier:</h2>
            <ul>
                <li>Majouwayi: {majouwayi}€</li>
                <li>Féléké: {féléké}€</li>
                <li>Mabawa: {mabawa}€</li>

            </ul>
            <p>Total : {majouwayi + féléké + mabawa} €</p>

        </div>
    )
}

export default Cart
