import React from 'react'
import { useContext } from 'react'
import UserContext from '../context/UserContext'

function Login() {
    const [username, setUsername] = React.useState('')
    const [password, setPassword] = React.useState('')
    const { SetUser } = useContext(UserContext)

    const handleSubmit = () => {
        SetUser({ username, password })
    }

    return (
        <div className='flex justify-center items-center gap-2' >
            <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
            /> { "  "}
            <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
            />
            <button  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 " onClick={handleSubmit}>Submit</button>
        </div>
    )
}

export default Login