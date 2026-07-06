import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/features/taskSlice";
import TodoList from "./TodoList";
const Home = () => {
  const [todo, setTodo] = useState("");
  const dispatch = useDispatch();
  const addTodo = (e) => {
    e.preventDefault();
    dispatch(addTask(todo));
  };

  return (
    <>
      <form onSubmit={addTodo}>
        <input
          name="todo"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          type="text"
        />

        <button type="submit"> Add Todo </button>
      </form>

      <TodoList />
    </>
  );
};

export default Home;
