import React from 'react';
import { CATEGORIES } from '../App';
import './Toolbar.css';

function Toolbar({
  search, setSearch,
  filter, setFilter,
  catFilter, setCatFilter,
  doneCount, onClearDone,
}) {
  const STATUS_FILTERS = [
    { val: 'all',    label: 'Все' },
    { val: 'active', label: 'Активные' },
    { val: 'done',   label: 'Готово' },
  ];

  return (
    <>
      <div className="toolbar">
        <div className="search-wrap">
          <span className="search-icon" aria-hidden="true">›</span>
          <input
            className="input-search"
            type="text"
            placeholder="Поиск задач..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Поиск задач"
          />
        </div>

        <div className="filter-btns" role="group" aria-label="Фильтр по статусу">
          {STATUS_FILTERS.map(({ val, label }) => (
            <button
              key={val}
              className={`filter-btn ${filter === val ? 'active' : ''}`}
              onClick={() => setFilter(val)}
            >
              {label}
            </button>
          ))}
        </div>

        {doneCount > 0 && (
          <button className="btn-clear" onClick={onClearDone} title="Удалить все выполненные">
            Удалить выполненные ({doneCount})
          </button>
        )}
      </div>

      <div className="cat-filter" role="group" aria-label="Фильтр по категории">
        <button
          className={`cat-filter-btn ${catFilter === 'all' ? 'active' : ''}`}
          onClick={() => setCatFilter('all')}
        >
          Все категории
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            className={`cat-filter-btn ${catFilter === cat.id ? 'active' : ''}`}
            onClick={() => setCatFilter(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </>
  );
}

export default Toolbar;
