import React from 'react';
import { CATEGORIES } from '../App';
import './AddTaskForm.css';

/**
 * AddTaskForm — форма для добавления новой задачи.
 *
 * Пропсы:
 *  @param {string}   text       — текст новой задачи
 *  @param {Function} setText    — сеттер текста
 *  @param {string}   selCat     — выбранная категория
 *  @param {Function} setSelCat  — сеттер категории
 *  @param {Function} onAdd      — обработчик добавления
 */
function AddTaskForm({ text, setText, selCat, setSelCat, onAdd }) {
  // Обработка нажатия Enter
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') onAdd();
  };

  return (
    <div className="add-form">
      {/* Поле ввода + кнопка */}
      <div className="form-top">
        <input
          className="input-task"
          type="text"
          placeholder="Добавить новую задачу..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          maxLength={200}
        />
        <button className="btn-add" onClick={onAdd}>
          + Добавить
        </button>
      </div>

      {/* Выбор категории */}
      <div className="form-bottom">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            className={`cat-badge ${selCat === cat.id ? 'active' : ''}`}
            onClick={() => setSelCat(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default AddTaskForm;
