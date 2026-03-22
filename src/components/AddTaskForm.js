import React from 'react';
import { CATEGORIES } from '../App';
import './AddTaskForm.css';

function AddTaskForm({ text, setText, selCat, setSelCat, onAdd }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') onAdd();
  };

  return (
    <div className="add-form">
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
