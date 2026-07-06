import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};
const taskSlice = createSlice({
  name: "task",
  initialState,

  reducers: {
    addTask: (state, action) => {
      state.items.push({
        id: Date.now(),
        name: action.payload,
      });
    },
    removeTask: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    editTask: (state, action) => {
      const { name, id } = action.payload;

      const itemExist = state.items.find((item) => item.id === id);

      if (itemExist) {
        itemExist.name = name;
      }
    },
  },
});

export const { addTask, removeTask, editTask } = taskSlice.actions;
export default taskSlice.reducer;
