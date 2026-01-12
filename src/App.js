import React, {useState} from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([])

  const addTodo = (text)=>{
    setTodos([...todos, {id:Date.now(),text,done:false}
    ])
  }

  const deleteTodo = (id)=>{
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const toggleTodo = (id)=>{
    setTodos(todos.map(todo=>todo.id === id ? {...todo, done: !todo.done}:todo)
    )
  }

  return (
    <div className="container">
      <h1>Todo List</h1>
      <TodoForm addTodo={addTodo}/>
      <TodoList
        todos={todos}
        deleteTodo={deleteTodo}
        toggleTodo={toggleTodo}
      />
    </div>
  )
}

export default App;