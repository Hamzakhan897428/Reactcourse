import React from 'react'
import user from '../User/User';
import { useEffect } from 'react';
function Github() {
    const [data,setData]=React.useState([])
    useEffect(()=>{
        fetch('https://api.github.com/users/HamzaKhan897428')
        .then(response => response.json())
        .then(data=>{
            console.log(data);
             setData(data)
        })
    },[])
  return (
    <div>
      <h1 className=" text-center text-3xl">Github followers{data.followers}</h1>
      <img src={data.avatar_url} alt="avatar" className='w-32 h-32 rounded-full mx-auto mt-4'/>
    </div>
  )
}
export default Github
