import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { editTask, removeTask } from "../redux/features/taskSlice";
const TodoList = () => {
  const todoData = useSelector((state) => state.todoTasks.items);
  const [editId, setEditId] = useState(null);
  const [value, setValue] = useState("");
  const dispatch = useDispatch();

  const handleEdit = (item) => {
    setEditId(item.id);
    setValue(item.name);
  };

  const handleSave = (id) => {
    dispatch(
      editTask({
        id: id,
        name: value,
      }),
    );

    setEditId(null);
    setValue("");
  };

  return (
    <>
      {todoData.map((item) => {
        return (
          <li key={item.id}>
            {item.id === editId ? (
              <>
                <input
                  type="text"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                />
                <button onClick={() => handleSave(item.id)}>Save</button>
              </>
            ) : (
              <>
                <span> {item.name} </span>
                <button onClick={() => handleEdit(item)}> Edit </button>
                <button onClick={() => dispatch(removeTask(item.id))}>
                  Delete
                </button>
              </>
            )}
          </li>
        );
      })}
    </>
  );
};

export default TodoList;
