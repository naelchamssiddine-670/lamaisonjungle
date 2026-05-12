// Label de quantité de nourriture que j'ai sur ma boutique en ligne
const quantityLabel = {
    1: 'peu',
    2: 'modérément',
    3: 'beaucoup',
    4: 'énormément'
}

const CareScale = ({scaleValue, careType}) => {
    const range = [1,2,3];
    const scaletype = careType === 'light' ? '🌞' : '💧';

    return(
        <div>
            onClick={() => {
                alert(`On a besoin de ${quantityLabel[scaleValue]} ${careType === 'light' ? 'de lumière' : 'eau'}`)
            }}

            {
                range.map((rangeElement) =>
                    scaleValue >= rangeElement ? (
                    <span key={rangeElement.toString()}>{scaletype}</span>) : null
                )
            }
        </div>
    )
}

export default CareScale
