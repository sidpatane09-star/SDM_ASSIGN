import type { Food } from '../types/Food'
import config from '../utils/Config'
import { useDispatch } from 'react-redux'
import { addToCartAction } from '../../slices/CartSlice'

// function FoodCard(props: { food: Food }) {
//     const food = props.food
function FoodCard({ food }: { food: Food }) {
    const dispatch = useDispatch()
    const handleAddToCartClick = () => {
        dispatch(addToCartAction({ ...food, qty: 1 }))
    }
    return (
        <div className="card bg-base-100 w-80 shadow-sm mt-2">
            <figure>
                <img
                    src={config.BASE_URL + '/foodimage/' + food.image}
                    alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{food.name}</h2>
                <p>{food.description}</p>
                <h2 className="card-title">Rs : {food.price}</h2>
                <div className="card-actions justify-end">
                    <button className="btn btn-primary" onClick={handleAddToCartClick}>Add To Cart</button>
                </div>
            </div>
        </div>
    )
}

export default FoodCard
