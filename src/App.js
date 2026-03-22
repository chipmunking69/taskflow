import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import Stats from './components/Stats';
import AddTaskForm from './components/AddTaskForm';
import Toolbar from './components/Toolbar';
import TaskList from './components/TaskList';
import './App.css';

// ── Константы ──────────────────────────────────────────────
export const CATEGORIES = [
  { id: 'work',     label: 'Работа',    cls: 'cat-work' },
  { id: 'personal', label: 'Личное',    cls: 'cat-personal' },
  { id: 'study',    label: 'Учёба',     cls: 'cat-study' },
  { id: 'health',   label: 'Здоровье',  cls: 'cat-health' },
  { id: 'other',    label: 'Прочее',    cls: 'cat-other' },
];

const STORAGE_KEY = 'taskflow_tasks_v1';

// ── Утилиты ────────────────────────────────────────────────
function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

// ── Компонент App ──────────────────────────────────────────
function App() {
  // Состояния (useState)
  const [tasks, setTasks]         = useState(loadTasks);
  const [text, setText]           = useState('');
  const [selCat, setSelCat]       = useState('work');
  const [search, setSearch]       = useState('');
  const [filter, setFilter]       = useState('all');    // all | active | done
  const [catFilter, setCatFilter] = useState('all');

  // Эффект: сохранение в localStorage при изменении задач (useEffect)
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // Добавление задачи
  const addTask = () => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const newTask = {
      id: Date.now(),
      text: trimmed,
      done: false,
      cat: selCat,
      createdAt: new Date().toISOString(),
    };

    setTasks(prev => [newTask, ...prev]);
    setText('');
  };

  // Переключение статуса
  const toggleTask = (id) =>
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));

  // Удаление одной задачи
  const removeTask = (id) =>
    setTasks(prev => prev.filter(t => t.id !== id));

  // Очистка выполненных
  const clearDone = () =>
    setTasks(prev => prev.filter(t => !t.done));

  // Фильтрация списка (useMemo — пересчитывается только при изменении зависимостей)
  const filtered = useMemo(() => {
    let list = tasks;

    if (filter === 'active') list = list.filter(t => !t.done);
    if (filter === 'done')   list = list.filter(t =>  t.done);

    if (catFilter !== 'all') list = list.filter(t => t.cat === catFilter);

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(t => t.text.toLowerCase().includes(q));
    }

    return list;
  }, [tasks, filter, catFilter, search]);

  // Статистика
  const total  = tasks.length;
  const done   = tasks.filter(t => t.done).length;
  const active = total - done;
  const pct    = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="app">
      <Header />

      {/* 📊 Статистика */}
      <Stats total={total} active={active} done={done} pct={pct} />

      {/* ➕ Форма добавления задачи */}
      <AddTaskForm
        text={text}
        setText={setText}
        selCat={selCat}
        setSelCat={setSelCat}
        onAdd={addTask}
      />

      {/* 🔎 Поиск + фильтры */}
      <Toolbar
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        catFilter={catFilter}
        setCatFilter={setCatFilter}
        doneCount={done}
        onClearDone={clearDone}
      />

      {/* 📋 Список задач */}
      <TaskList
        tasks={filtered}
        search={search}
        totalTasks={total}
        onToggle={toggleTask}
        onRemove={removeTask}
        filter={filter}
      />
    </div>
  );
}

export default App;
