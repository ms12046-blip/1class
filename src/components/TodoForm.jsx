import {useState} from "react"

function TodoForm({addTodo}) {
  const [text, setText] = useState("")

  const handleSubmit = () => {
    if (text.trim() === "") 
        return
    addTodo(text)
    setText("")}

  return (
    <div>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="введите задачу"
      />
      <button onClick={handleSubmit}>добавить</button>
    </div>
  )
}

export default TodoForm;