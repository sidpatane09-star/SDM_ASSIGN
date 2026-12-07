import axios, { type AxiosResponse } from "axios";
import config from "../utils/Config";
import type { APIResponse } from "../types/API";
import type { Food } from "../types/Food";

export function FoodMenu(): Promise<AxiosResponse<APIResponse<Food[]>>> {
    const URL = config.BASE_URL + '/food/menu'
    return axios.get(URL)
}