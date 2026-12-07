import { useEffect, useState } from "react"
import { userGetProfile, userUpdateProfile } from "../services/UserService"
import config from "../utils/Config"
import { toast } from "react-toastify"

function ProfilePage() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [mobile, setMobile] = useState('')

    const getUserProfile = async () => {
        const token = sessionStorage.getItem(config.TOKEN)!
        try {
            const response = await userGetProfile(token)
            const result = response.data
            if (result.status == 'success') {
                const user = result.data!
                setName(user.name)
                setEmail(user.email)
                setMobile(user.mobile)
            }
        } catch (error) {
            console.log(error)
        }
    }

    const handleUpdateProfileClick = async () => {
        const token = sessionStorage.getItem(config.TOKEN)!
        try {
            const response = await userUpdateProfile(token, mobile)
            const result = response.data
            if (result.status == 'success')
                toast.success('Profile updated successfully')
            else
                toast.error('Failed to udpate profile')
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getUserProfile()
    }, [])

    return (
        <div className='w-3/4 mx-auto'>
            <h1 className="h1-title p-2">User Profile</h1>
            <div className="p-2 flex justify-between">
                <input type="text" value={name} readOnly className="input w-1/2 me-2" />
                <input type="email" value={email} readOnly className="input w-1/2 ms-2" />
            </div>
            <div className="p-2">
                <input type="tel" value={mobile} onChange={e => setMobile(e.target.value)} className="input w-full" />
            </div>
            <div className="p-2">
                <button className="btn btn-success" onClick={handleUpdateProfileClick}>update</button>
            </div>
        </div >
    )
}

export default ProfilePage
