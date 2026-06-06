import { useState } from "react";

const TodoApp = () => {
  const [inputText, setInputText] = useState("");
  const [todo, setTodo] = useState([]);

  const addTodo = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    const newTodo = {
      id: Date.now(),
      todoValue: inputText,
      completed: false,
      editing: false,
    };
    setTodo((prev) => [...prev, newTodo]);
    setInputText("");
  };

  const deleteTodo = (id) => {
    setTodo((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleTodo = (id) => {
    setTodo((prev) =>
      prev.map((item) => {
        return item.id === id ? { ...item, completed: !item.completed } : item;
      }),
    );
  };

  const editingTodo = (id) => {
    setTodo((prev) =>
      prev.map((item) => {
        return item.id === id ? { ...item, editing: !item.editing } : item;
      }),
    );
  };

  const updateTodo = (id, newText) => {
    setTodo((prev) =>
      prev.map((item) => {
        return item.id === id ? { ...item, todoValue: newText } : item;
      }),
    );
  };

  return (
    <>
      <form>
        <input
          type="text"
          name="inputText"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button onClick={addTodo}> Add Item </button>
      </form>

      {todo.map((todoItem) => {
        return (
          <div key={todoItem.id}>
            {todoItem.editing ? (
              <input
                value={todoItem.todoValue}
                onChange={(e) => updateTodo(todoItem.id, e.target.value)}
              />
            ) : (
              <span
                style={{
                  textDecoration: todoItem.completed ? "line-through" : "none",
                }}
              >
                {todoItem.todoValue}
              </span>
            )}

            <button onClick={() => toggleTodo(todoItem.id)}>
              {todoItem.completed ? "undo" : "Complete"}
            </button>

            <button onClick={() => editingTodo(todoItem.id)}>
              {todoItem.editing ? "Save" : "Edit"}
            </button>

            <button onClick={() => deleteTodo(todoItem.id)}>Dlete</button>
          </div>
        );
      })}
    </>
  );
};

export default TodoApp;
