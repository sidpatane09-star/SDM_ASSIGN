import config from '../utils/Config'
import type { CartItem } from '../types/Food'
import { useDispatch } from 'react-redux'
import { decrementQtyAction, incrementQtyAction } from '../../slices/CartSlice'

function CartCard({ cartItem }: { cartItem: CartItem }) {
    const dispatch = useDispatch()
    return (
        <li className="list-row">
            <div><img className="size-10 rounded-box" alt="Tailwind CSS list item" src={config.BASE_URL + '/foodImage/' + cartItem.image} /></div>
            <div>
                <div>{cartItem.name}</div>
                <div className="text-xs uppercase font-semibold opacity-60">Rs : {cartItem.price} </div>
            </div>
            <button className="btn btn-square btn-ghost" onClick={() => { dispatch(incrementQtyAction(cartItem.fid)) }}>+</button>
            <label className="my-auto text-xl">{cartItem.qty}</label>
            <button className="btn btn-square btn-ghost text-xl" onClick={() => { dispatch(decrementQtyAction(cartItem.fid)) }}>-</button>
        </li>
    )
}

export default CartCard
