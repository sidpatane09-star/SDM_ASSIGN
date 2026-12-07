import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { userSignup } from '../services/UserService'
import { toast } from 'react-toastify'

function SignupPage() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [mobile, setMobile] = useState('')
    const navigate = useNavigate()

    const handleSignupClick = async () => {
        try {
            const response = await userSignup({ email, mobile, name, password })
            const result = response.data
            if (result.status == 'success') {
                toast.success('Account created...')
                navigate('/')
            }
            else
                toast.error('Signup Failed...')
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className="w-2/5 bg-amber-100 mx-auto m-2 p-3 border rounded">
            <h2>Create new account.</h2>
            <label className="floating-label mt-3">
                <span>Name</span>
                <input type="text" placeholder="name" className="input input-md" onChange={e => setName(e.target.value)} />
            </label>
            <label className="floating-label mt-3">
                <span>Email</span>
                <input type="email" placeholder="mail@site.com" className="input input-md" onChange={e => setEmail(e.target.value)} />
            </label>
            <label className="floating-label mt-3">
                <span>Password</span>
                <input type="password" placeholder="*******" className="input input-md" onChange={e => setPassword(e.target.value)} />
            </label>
            <label className="floating-label mt-3">
                <span>Mobile</span>
                <input type="tel" placeholder="+91XXXXXXXXXX" className="input input-md" onChange={e => setMobile(e.target.value)} />
            </label>
            <div className="mt-3">
                <label>Already Have an account? To login <Link to="/" className="text-blue-600">Click Here</Link></label>
            </div>
            <div className="mt-3">
                <button className="btn btn-success" onClick={handleSignupClick}>signup</button>
            </div>
        </div>
    )
}

export default SignupPage
