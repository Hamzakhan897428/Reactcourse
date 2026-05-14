import React from 'react'
import { useDispatch } from 'react-redux'
import{addTodo} from'../features/todo/todoSlice'
function AddTodo() {
const dispatch=useDispatch()
    const [input,setInput] = React.useState("")
    const AddTodoHandler = (e)=>{
        e.preventDefault()
        dispatch(addTodo(input))
        setInput("")
    }
  return (
    <div className="flex items-center justify-center min-h-screen  from-blue-100 to-purple-100">
      <form  onSubmit={AddTodoHandler} className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Add Todo</h2>
        
        <div className="mb-4">
          <input
          value={input}
          onChange={(e)=>setInput(e.target.value)}
            type="text"
            placeholder="Enter your todo..."
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition duration-200"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition duration-200 transform hover:scale-105"
        >
          Add Todo
        </button>
      </form>
    </div>
  )
}

export default AddTodo
