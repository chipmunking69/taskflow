import React, { useState, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  addTask,
  toggleTask,
  removeTask,
  clearDone,
  selectAllTasks,
  selectActiveTasks,
  selectDoneTasks,
} from './tasksSlice';
import Header from './components/Header';
import Stats from './components/Stats';
import AddTaskForm from './components/AddTaskForm';
import Toolbar from './components/Toolbar';
import TaskList from './components/TaskList';
import './App.css';

export const CATEGORIES = [
  { id: 'work',     label: 'Работа',   cls: 'cat-work' },
  { id: 'personal', label: 'Личное',   cls: 'cat-personal' },
  { id: 'study',    label: 'Учёба',    cls: 'cat-study' },
  { id: 'health',   label: 'Здоровье', cls: 'cat-health' },
  { id: 'other',    label: 'Прочее',   cls: 'cat-other' },
];

function App() {
  const dispatch = useDispatch();

  const allTasks    = useSelector(selectAllTasks);
  const activeTasks = useSelector(selectActiveTasks);
  const doneTasks   = useSelector(selectDoneTasks);

  const [text,      setText]      = useState('');
  const [selCat,    setSelCat]    = useState('work');
  const [search,    setSearch]    = useState('');
  const [filter,    setFilter]    = useState('all');
  const [catFilter, setCatFilter] = useState('all');

  const handleAdd = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    dispatch(addTask({
      id: Date.now(),
      text: trimmed,
      done: false,
      cat: selCat,
      createdAt: new Date().toISOString(),
    }));
    setText('');
  };

  const filtered = useMemo(() => {
    let list = allTasks;
    if (filter === 'active') list = activeTasks;
    if (filter === 'done')   list = doneTasks;
    if (catFilter !== 'all') list = list.filter(t => t.cat === catFilter);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(t => t.text.toLowerCase().includes(q));
    }
    return list;
  }, [allTasks, activeTasks, doneTasks, filter, catFilter, search]);

  const total  = allTasks.length;
  const done   = doneTasks.length;
  const active = activeTasks.length;
  const pct    = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="app">
      <Header />
      <Stats total={total} active={active} done={done} pct={pct} />
      <AddTaskForm
        text={text}
        setText={setText}
        selCat={selCat}
        setSelCat={setSelCat}
        onAdd={handleAdd}
      />
      <Toolbar
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        catFilter={catFilter}
        setCatFilter={setCatFilter}
        doneCount={done}
        onClearDone={() => dispatch(clearDone())}
      />
      <TaskList
        tasks={filtered}
        search={search}
        totalTasks={total}
        onToggle={id => dispatch(toggleTask(id))}
        onRemove={id => dispatch(removeTask(id))}
        filter={filter}
      />
    </div>
  );
}

export default App;
