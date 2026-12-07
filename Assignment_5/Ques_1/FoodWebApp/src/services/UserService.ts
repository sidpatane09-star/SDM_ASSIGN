import axios, { type AxiosResponse } from "axios";
import type { APIResponse } from "../types/API";
import type { UserProfile, UserSignin, UserSignup } from "../types/User";
import config from "../utils/Config";

export function userSignIn(email: string, password: string): Promise<AxiosResponse<APIResponse<UserSignin>>> {
    const URL = config.BASE_URL + '/user/signin'
    const body = { email, password }
    return axios.post(URL, body)
}

export function userSignup(body: UserSignup): Promise<AxiosResponse<APIResponse<any>>> {
    const URL = config.BASE_URL + '/user/signup'
    return axios.post(URL, body)
}

export function userGetProfile(token: string): Promise<AxiosResponse<APIResponse<UserProfile>>> {
    const URL = config.BASE_URL + '/user'
    const headers = { token }
    return axios.get(URL, { headers })
}

export function userUpdateProfile(token: string, mobile: string): Promise<AxiosResponse<APIResponse<any>>> {
    const URL = config.BASE_URL + '/user'
    const headers = { token }
    const body = { mobile }
    return axios.put(URL, body, { headers })
}