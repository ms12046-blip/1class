function TodoItem({todo, deleteTodo, toggleTodo}) {
    return (
      <li>
        <span
          onClick={() => toggleTodo(todo.id)}
          style={{
            textDecoration: todo.done ? "line-through" : "none",
            cursor: "pointer",
          }}
        >
          {todo.text}
        </span>
        <button onClick={()=>deleteTodo(todo.id)}>удалить</button>
      </li>
    )
  }
  
  export default TodoItem;