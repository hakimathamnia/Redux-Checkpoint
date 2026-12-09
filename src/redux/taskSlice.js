import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  tasks: [
    { id: 1, description: "Revoir le cours sur Redux", isDone: true },
    { id: 2, description: "Créer les composants de la ToDo App", isDone: false },
    { id: 3, description: "Pousser le projet sur GitHub", isDone: false },
  ],
  filter: "all", // "all" | "done" | "notDone"
};

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.tasks.push({
        id: Date.now(),
        description: action.payload,
        isDone: false,
      });
    },
    toggleTask: (state, action) => {
      const task = state.tasks.find((t) => t.id === action.payload);
      if (task) task.isDone = !task.isDone;
    },
    editTask: (state, action) => {
      const { id, description } = action.payload;
      const task = state.tasks.find((t) => t.id === id);
      if (task) task.description = description;
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload);
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addTask, toggleTask, editTask, deleteTask, setFilter } =
  taskSlice.actions;

export default taskSlice.reducer;
