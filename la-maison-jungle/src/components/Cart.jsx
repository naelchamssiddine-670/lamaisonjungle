/**
 * Le composant Cart représente le panier de courses.
 */

const Cart = () => {
    const majouwayi = 10
    const féléké = 1
    const mabawa = 30


    return (
        <div>
            <h2>Panier</h2>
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