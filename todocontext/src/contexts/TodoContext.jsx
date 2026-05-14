import {createContext,useContext, useReducer, useEffect} from "react"

const todoReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_TODO':
            return [...state, action.payload];
        case 'UPDATE_TODO':
            return state.map(todo => todo.id === action.payload.id ? action.payload : todo);
        case 'DELETE_TODO':
            return state.filter(todo => todo.id !== action.payload);
        case 'TOGGLE_COMPLETE':
            return state.map(todo => todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo);
        default:
            return state;
    }
};

export const TodoContext = createContext({
    todos:[],
    addTodo:(todo)=>{},
    updatedTodo:(id,todo)=>{},
    deleteTodo:(id)=>{},
    toggleComplete:(id)=>{},    
})

export const useTodo=()=>{
    return useContext(TodoContext)
}

export const TodoProvider = ({children}) => {
    const [todos, dispatch] = useReducer(todoReducer, []);

    useEffect(() => {
        const storedTodos = JSON.parse(localStorage.getItem("todos"));
        if (storedTodos && storedTodos.length > 0) {
            storedTodos.forEach(todo => dispatch({ type: 'ADD_TODO', payload: todo }));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    const addTodo = (todo) => {
        dispatch({ type: 'ADD_TODO', payload: todo });
    };

    const updatedTodo = (id, todo) => {
        dispatch({ type: 'UPDATE_TODO', payload: { id, ...todo } });
    };

    const deleteTodo = (id) => {
        dispatch({ type: 'DELETE_TODO', payload: id });
    };

    const toggleComplete = (id) => {
        dispatch({ type: 'TOGGLE_COMPLETE', payload: id });
    };

    return (
        <TodoContext.Provider value={{ todos, addTodo, updatedTodo, deleteTodo, toggleComplete }}>
            {children}
        </TodoContext.Provider>
    );
};