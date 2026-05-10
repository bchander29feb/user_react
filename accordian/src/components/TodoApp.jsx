import { useState } from "react";

const TodoApp = () => {
  const [todo, setTodo] = useState("");
  const [toodList, setTodoList] = useState([]);
  const handleSubmitForm = (e) => {
    e.preventDefault();
    setTodoList([...toodList, todo]);
  };
  const handleDelete = (index) => {
    setTodoList((prev) => prev.filter((_, id) => id !== index));
  };

  const handleEdit = (index) => {
    const newText = prompt("", toodList[index]);
    if (!newText) {
      return;
    }
    let newTodoList = [...toodList];
    newTodoList[index] = newText;
    setTodoList(newTodoList);
  };

  return (
    <>
      <form onSubmit={handleSubmitForm}>
        <input
          type="text"
          name="todo"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
        />
        <button type="submit"> Add Item </button>
      </form>

      <ul>
        {toodList.map((item, index) => {
          return (
            <li key={index}>
              {item}
              <button onClick={() => handleDelete(index)}> Delete </button>
              <button onClick={() => handleEdit(index)}> Edit </button>
            </li>
          );
        })}
      </ul>
    </>
  );
};

export default TodoApp;
