  
import { useState } from 'react'
import React from 'react'
import UserContext from './UserContext'

const UserContextProvider=({children})=>{
    const [user,SetUser]=useState(null)
return(
    <UserContext.Provider  value={{ user, SetUser}}>
        {children}
        </UserContext.Provider>
)
}
export default UserContextProvider