import Login from './components/Login'
import Profile from './components/Profile'
import UserContextProvider from './context/UserContextProvider'  // ✅ imported

function App() {
  return (
    <UserContextProvider>   {/* ✅ capital U */}
      <h1 className='text-2xl font-bold text-center pt-5 pb-8'>Context lecture one</h1>
      <Login />
      <Profile />
    </UserContextProvider>
  )
}

export default App