import { useEffect, useState } from "react"
import { FoodMenu } from "../services/FoodService"
import type { Food } from "../types/Food"
import FoodCard from "../components/FoodCard"

function FoodMenuPage() {
    const [foodItems, setFoodItems] = useState<Food[]>([])

    const getFoodMenu = async () => {
        try {
            const response = await FoodMenu()
            const result = response.data
            if (result.status == 'success') {
                setFoodItems(result.data!)
            }
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getFoodMenu()
    }, [])

    return (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3">
            {foodItems.map(food => <FoodCard food={food} />)}
        </div>
    )
}

export default FoodMenuPage
