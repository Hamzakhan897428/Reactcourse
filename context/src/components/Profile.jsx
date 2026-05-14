import { useContext } from 'react'
import UserContext from '../context/UserContext'

function Profile() {
    const { user } = useContext(UserContext)

    if (!user) return <div className='flex justify-center items-center'>Please login</div>

    return <div className='flex justify-center  items-center'>Welcome, {user.username}</div>
}

export default Profile