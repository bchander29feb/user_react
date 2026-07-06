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
  };

  const todoComplete = (id) => {
    setTodo((prev) =>
      prev.map((item) => {
        return item.id === id ? { ...item, completed: !item.completed } : item;
      }),
    );
  };

  const editTodo = (id) => {
    setTodo((prev) =>
      prev.map((item) => {
        return item.id === id ? { ...item, editing: !item.editing } : item;
      }),
    );
  };

  const updateTodo = (id, newValue) => {
    setTodo((prev) =>
      prev.map((item) => {
        return item.id === id ? { ...item, todoValue: newValue } : item;
      }),
    );
  };

  const delteTodo = (id) => {
    setTodo((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <>
      <form onSubmit={addTodo}>
        <input
          name="inputText"
          value={inputText}
          type="text"
          onChange={(e) => setInputText(e.target.value)}
        />
        <button type="submit"> Add Todo </button>
      </form>

      {todo.length === 0 ? (
        <h2 style={{ margin: "30px 0" }}> No Data Found </h2>
      ) : (
        <table border="1">
          <thead>
            <tr>
              <th> Todo Item </th>
              <th> Action </th>
              <th> status </th>
            </tr>
          </thead>

          <tbody>
            {todo.map((item) => {
              return (
                <tr key={item.id}>
                  <td>
                    {item.editing ? (
                      <input
                        value={item.todoValue}
                        onChange={(e) => updateTodo(item.id, e.target.value)}
                      />
                    ) : (
                      <span
                        style={{
                          textDecoration: item.completed
                            ? "line-through"
                            : "none",
                        }}
                      >
                        {item.todoValue}
                      </span>
                    )}
                  </td>
                  <td>
                    <button onClick={() => editTodo(item.id)}>
                      {item.editing ? "Save" : "Edit"}
                    </button>
                    <button onClick={() => todoComplete(item.id)}>
                      {item.completed ? "Undo" : "Completed"}
                    </button>
                    <button onClick={() => delteTodo(item.id)}> Delete </button>
                  </td>
                  <td>{item.completed ? "Complted" : "Not Complted"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </>
  );
};

export default TodoApp;
