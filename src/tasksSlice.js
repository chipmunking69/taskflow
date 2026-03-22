import { createSlice } from '@reduxjs/toolkit';

const STORAGE_KEY = 'taskflow_tasks_v1';

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveToStorage(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: loadFromStorage(),
  reducers: {
    addTask(state, action) {
      state.unshift(action.payload);
      saveToStorage(state);
    },
    toggleTask(state, action) {
      const task = state.find(t => t.id === action.payload);
      if (task) task.done = !task.done;
      saveToStorage(state);
    },
    removeTask(state, action) {
      const next = state.filter(t => t.id !== action.payload);
      saveToStorage(next);
      return next;
    },
    clearDone(state) {
      const next = state.filter(t => !t.done);
      saveToStorage(next);
      return next;
    },
  },
});

export const { addTask, toggleTask, removeTask, clearDone } = tasksSlice.actions;

export const selectAllTasks    = state => state.tasks;
export const selectActiveTasks = state => state.tasks.filter(t => !t.done);
export const selectDoneTasks   = state => state.tasks.filter(t =>  t.done);

export default tasksSlice.reducer;
