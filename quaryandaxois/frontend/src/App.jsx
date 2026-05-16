import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import axios from 'axios'
function App() {
//  const { products, error, loading } = customReactQuary('/api/products')
  const [products, setProducts] = useState([])
  const[error, setError] = useState(false)
  const [loading, setLoading] = useState(false)
  const[search,setSearch] = useState('')
  useEffect(() => { 
    const controller = new AbortController()
    ;(async () => {
     try {
      setLoading(true)
      setError(false)
       const response = await axios.get('/api/products?search='+search,{signal:controller.signal  })
       console.log(response.data);
       setProducts(response.data)
       setLoading(false)
     } catch (error) {
        if(axios.isCancel(error)){
          console.log('Request cancelled');
          return
        }
      setError(true)
        setLoading(false)
     }
    })()
    //CLEANUP CODE
        return () => {
          controller.abort()
        }
  }, [search]) 
if (error){
    return <h1>Something went wrong</h1>
  }
  if(loading){
    return <h1>Loading...</h1>
  }

  return (
    <>
      <h1>axois api learning start</h1>
      <input type="text"
      value={search}
      onChange={(e)=>setSearch(e.target.value)}
      
      />
      {loading &&(<h1>Loading...</h1>)}
        {error &&(<h1>Something went wrong</h1>)}
      <h2>Number of products:{products.length}</h2>
    </>
  )
}
export default App
const customReactQuary=(urlPath)=>{
  return {products, error, loading}
}
