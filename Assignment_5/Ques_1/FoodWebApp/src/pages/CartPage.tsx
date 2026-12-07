
import { useDispatch, useSelector } from 'react-redux';
import type { StoreType } from '../../store';
import CartCard from '../components/CartCard';
import { useEffect, useState } from 'react';
import config from '../utils/Config';
import { orderPlace } from '../services/OrderService';
import { toast } from 'react-toastify';
import { clearCartAction } from '../../slices/CartSlice';
function CartPage() {
    const cartItems = useSelector((store: StoreType) => store.cartReducer.cartItems)
    const dispatch = useDispatch()
    const [totalQty, setTotalQty] = useState(0)
    const [totalBill, setTotalBill] = useState(0)

    const calculateBillSummary = () => {
        let qty = 0
        let total = 0
        for (let c of cartItems) {
            qty += c.qty
            total += (c.qty * c.price)
            setTotalQty(qty)
            setTotalBill(total)
        }
    }

    const handlePlaceOrderClick = async () => {
        try {
            const token = sessionStorage.getItem(config.TOKEN)!
            const response = await orderPlace(totalBill, cartItems, token)
            const result = response.data
            if (result.status == 'success') {
                toast.success('Order placed successfully')
                dispatch(clearCartAction())
            } else
                toast.error('Order Failed')
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        calculateBillSummary()
    }, [cartItems])
    return (
        cartItems.length != 0 ?
            <div className=" grid grid-cols-2">
                <div className=" m-2">
                    <ul className="list bg-base-100 rounded-box shadow-md">
                        {cartItems.map(c => <CartCard cartItem={c} />)}
                    </ul>
                </div>
                <div className=" m-2 text-center">
                    <h1 className='h1-title'>Bill Summary</h1>
                    <div className="stats stats-vertical lg:stats-horizontal shadow mt-2">
                        <div className="stat">
                            <div className="stat-title">#items</div>
                            <div className="stat-value">{cartItems.length}</div>
                        </div>

                        <div className="stat">
                            <div className="stat-title">#qty</div>
                            <div className="stat-value">{totalQty}</div>
                        </div>

                        <div className="stat">
                            <div className="stat-title">total</div>
                            <div className="stat-value">{totalBill}</div>
                        </div>
                    </div>
                    <div className='mt-2'>
                        <button className='btn btn-primary w-3/7' onClick={handlePlaceOrderClick}>Place Order</button>
                    </div>
                </div>
            </div>
            :
            <h1 className='h1-title'>Your cart is empty... :(</h1>
    )
}

export default CartPage
