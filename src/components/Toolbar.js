import React from 'react';
import { CATEGORIES } from '../App';
import './Toolbar.css';

/**
 * Toolbar — панель управления списком задач.
 * Содержит: поиск, фильтр по статусу, фильтр по категории, кнопку очистки.
 *
 * Пропсы:
 *  @param {string}   search      — строка поиска
 *  @param {Function} setSearch   — сеттер поиска
 *  @param {string}   filter      — текущий статус-фильтр ('all'|'active'|'done')
 *  @param {Function} setFilter   — сеттер статус-фильтра
 *  @param {string}   catFilter   — текущий категорийный фильтр
 *  @param {Function} setCatFilter— сеттер категорийного фильтра
 *  @param {number}   doneCount   — кол-во выполненных задач
 *  @param {Function} onClearDone — удалить все выполненные
 */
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
      {/* Строка: поиск + фильтры по статусу + очистка */}
      <div className="toolbar">
        {/* 🔎 Поиск */}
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

        {/* Фильтр по статусу */}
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

        {/* 🗑️ Очистить выполненные */}
        {doneCount > 0 && (
          <button className="btn-clear" onClick={onClearDone} title="Удалить все выполненные">
            Удалить выполненные ({doneCount})
          </button>
        )}
      </div>

      {/* 🏷️ Фильтр по категориям */}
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
