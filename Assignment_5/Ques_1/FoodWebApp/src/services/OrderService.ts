import type { AxiosResponse } from "axios";
import type { CartItem } from "../types/Food";
import type { APIResponse } from "../types/API";
import config from "../utils/Config";
import axios from "axios";
import type { OrderDetails } from "../types/Order";

export function orderPlace(total_amount: number, cartItems: CartItem[], token: string): Promise<AxiosResponse<APIResponse<any>>> {
    const URL = config.BASE_URL + '/order'
    const body = { total_amount, cartItems }
    const headers = { token }
    return axios.post(URL, body, { headers })
}

export function orderHistory(token: string): Promise<AxiosResponse<APIResponse<OrderDetails[]>>> {
    const URL = config.BASE_URL + '/order'
    const headers = { token }
    return axios.get(URL, { headers })
}