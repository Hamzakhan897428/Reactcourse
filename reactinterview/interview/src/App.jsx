import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const add=()=>{
    setCount((prevCount)=>prevCount+1)
    setCount((prevCount)=>prevCount+1)
    setCount((prevCount)=>prevCount+1)

  }
  const remove=()=>{
    setCount(count-1)
  }

  return (
    <>
    <h1>Invertiew question</h1>
    <button onClick={add}>
      {count}  </button>
      <button onClick={remove}>{count}</button>
      <footer> Footer:{count}</footer>
    </>
  )
}
export default App
