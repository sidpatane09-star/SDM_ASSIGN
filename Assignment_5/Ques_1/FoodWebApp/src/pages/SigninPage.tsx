import { useContext, useState } from "react"
import { Link, useNavigate } from "react-router"
import { userSignIn } from "../services/UserService"
import type { AxiosResponse } from "axios"
import type { APIResponse } from "../types/API"
import type { UserSignin } from "../types/User"
import { toast } from "react-toastify"
import config from "../utils/Config"
import { LoginStatusContext } from "../App"

function SigninPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const { setUserLoginStatus } = useContext(LoginStatusContext)!
    const navigate = useNavigate()

    const handleSigninClick = async () => {
        try {
            const response: AxiosResponse<APIResponse<UserSignin>> = await userSignIn(email, password)
            const result: APIResponse<UserSignin> = response.data
            if (result.status == 'success') {
                const user: UserSignin = result.data!
                window.sessionStorage.setItem(config.TOKEN, user.token)
                setUserLoginStatus(true)
                toast.success('Signin Successfull')
                navigate('/home')
            }
            else
                toast.error(result.error)
        } catch (error) {

        }
    }

    return (
        <div className="w-2/5 bg-amber-100 mx-auto m-2 p-3 border rounded">
            <h2>Login to your account.</h2>
            <label className="floating-label mt-3">
                <span>Email</span>
                <input type="email" placeholder="mail@site.com" className="input input-md" onChange={e => setEmail(e.target.value)} />
            </label>
            <label className="floating-label mt-3">
                <span>Password</span>
                <input type="password" placeholder="*******" className="input input-md" onChange={e => setPassword(e.target.value)} />
            </label>
            <div className="mt-3">
                <label>Don't Have an account yet? To Register <Link to="/signup" className="text-blue-600">Click Here</Link></label>
            </div>
            <div className="mt-3">
                <button className="btn btn-success" onClick={handleSigninClick}>signin</button>
            </div>
        </div>
    )
}

export default SigninPage
