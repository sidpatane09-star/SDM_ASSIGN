import { useEffect, useState } from "react"
import { orderHistory } from "../services/OrderService"
import config from "../utils/Config"
import type { OrderDetails } from "../types/Order"

function OrdersPage() {
    const [orderDetails, setOrderDetails] = useState<OrderDetails[]>([])

    const getOrderHistory = async () => {
        const token = sessionStorage.getItem(config.TOKEN)!
        try {
            const response = await orderHistory(token)
            const result = response.data
            if (result.status == 'success') {
                setOrderDetails(result.data!)
            }
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getOrderHistory()
    }, [])

    return (
        <div className="w-2/3 mx-auto">
            <table className="table table-zebra">
                <thead>
                    <tr>
                        <th>oid</th>
                        <th>odate</th>
                        <th>otime</th>
                        <th>deldate</th>
                        <th>bill</th>
                    </tr>
                </thead>
                <tbody>
                    {orderDetails.map(o => {
                        return <tr>
                            <td>{o.oid}</td>
                            <td>{o.odate.split('T')[0]}</td>
                            <td>{o.odate.split('T')[1]}</td>
                            <td>{o.deldate}</td>
                            <td>{o.total_amount}</td>
                        </tr>
                    })}
                </tbody>
            </table>
        </div>
    )
}

export default OrdersPage
