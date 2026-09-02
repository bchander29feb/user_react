import { useState } from "react";
import useTheme from "../hooks/useTheme";

const Todo = () => {
  const [inputValue, setInputValue] = useState("");
  const [todo, setTodo] = useState([]);
  const { theme, toggleTheme } = useTheme();

  const todoData = (e) => {
    e.preventDefault();

    if (!inputValue.trim()) {
      return;
    }

    const isDuplicate = todo.some((item) => {
      return item.todoVlaue.toLowerCase() === inputValue.trim().toLowerCase();
    });

    if (isDuplicate) {
      console.log(inputValue, "This is duplicate value");
      return;
    }

    const newObj = {
      id: Date.now(),
      todoVlaue: inputValue,
      isComplited: false,
      isEdditing: false,
    };

    setTodo((prev) => {
      return [...prev, newObj];
    });

    console.log("todo", todo);
  };

  const updateTodo = (id, newValue) => {
    setTodo((prev) =>
      prev.map((item) => {
        return item.id === id ? { ...item, todoVlaue: newValue } : item;
      }),
    );
  };

  const editTodo = (id) => {
    setTodo((prev) =>
      prev.map((item) => {
        return item.id === id
          ? { ...item, isEdditing: !item.isEdditing }
          : item;
      }),
    );
  };

  const toggleTodo = (id) => {
    setTodo((prev) =>
      prev.map((item) => {
        return item.id === id
          ? { ...item, isComplited: !item.isComplited }
          : item;
      }),
    );
  };

  const handleDete = (id) => {
    setTodo((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div
      style={{
        background: theme === "dark" ? "#000" : "#fff",
        color: theme === "dark" ? "#fff" : "#000",
      }}
      className="min-h-screen p-6"
    >
      <div className="mx-auto max-w-xl">
        <form
          onSubmit={todoData}
          className="flex w-full gap-3 rounded-lg bg-white p-6 shadow-md"
        >
          <input
            name="inputValue"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            type="text"
            placeholder="Enter todo"
            className="flex-1 rounded-md border border-gray-300 px-4 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          <button
            type="submit"
            className="rounded-md bg-blue-600 px-5 py-2 font-medium text-white transition hover:bg-blue-700"
          >
            Add Todo
          </button>
          <button onClick={toggleTheme}>
            Chnage Theme to {theme === "light" ? "dark" : "light"}{" "}
          </button>
        </form>

        {todo.length === 0 ? (
          <h2 className="my-4 text-center text-lg font-medium text-gray-500">
            No Data Found!
          </h2>
        ) : (
          <div className="mt-6 overflow-hidden rounded-lg bg-white shadow-md">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left">Todo</th>
                  <th className="px-4 py-3 text-left">Action</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3 text-left">Delete</th>
                </tr>
              </thead>

              <tbody>
                {todo.map((item) => {
                  return (
                    <tr key={item.id} className="border-t border-gray-200">
                      <td className="px-4 py-4">
                        {item.isEdditing ? (
                          <input
                            value={item.todoVlaue}
                            onChange={(e) =>
                              updateTodo(item.id, e.target.value)
                            }
                            className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                          />
                        ) : (
                          <span
                            style={{
                              textDecoration: item.isComplited
                                ? "line-through"
                                : "none",
                            }}
                            className="font-medium text-gray-800"
                          >
                            {item.todoVlaue}
                          </span>
                        )}
                      </td>

                      <td className="px-4 py-4">
                        <button
                          onClick={() => editTodo(item.id)}
                          className="rounded-md bg-yellow-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-yellow-600"
                        >
                          {item.isEdditing ? "Save" : "Edit"}
                        </button>
                      </td>

                      <td className="px-4 py-4">
                        <button
                          onClick={() => toggleTodo(item.id)}
                          className="rounded-md bg-green-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-green-700"
                        >
                          {item.isComplited ? "Undo" : "Completed"}
                        </button>
                      </td>

                      <td className="px-4 py-4">
                        <button
                          onClick={() => handleDete(item.id)}
                          className="rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-700"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Todo;
