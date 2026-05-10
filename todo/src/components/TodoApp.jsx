import { useState } from "react";

const TodoApp = () => {
  const [inputText, setInputText] = useState("");
  const [todo, setTodo] = useState([]);

  const handleTodo = (e) => {
    e.preventDefault();
    setTodo([...todo, inputText]);
    console.log(todo);
  };

  const handleDelete = (deleteIndex) => {
    const updatedList = todo.filter((_, index) => index !== deleteIndex);
    setTodo(updatedList);
  };

  const handleEdit = (index) => {
    const newText = prompt("edit", todo[index]);
    if (!newText) return;
    const newTodo = [...todo];
    newTodo[index] = newText;
    setTodo(newTodo);
  };

  return (
    <>
      <form action="">
        <label htmlFor="todo">Add Time </label>
        <input
          id="todo"
          type="text"
          name="inputText"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button onClick={handleTodo}> Add Item </button>
      </form>

      {todo.map((item, index) => {
        return (
          <li key={index}>
            {item[0].toUpperCase() + item.slice(1)}

            <button
              style={{ margin: " 0 0 0 10PX" }}
              onClick={() => handleDelete(index)}
            >
              Delete
            </button>

            <button
              style={{ margin: " 0 0 0 10PX" }}
              onClick={() => handleEdit(index)}
            >
              Edit
            </button>
          </li>
        );
      })}
    </>
  );
};

export default TodoApp;
