import React from 'react';
import { CATEGORIES } from '../App';
import './TaskList.css';

// ── Вспомогательная функция ───────────────────────────────
function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleString('ru', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

// ── TaskItem ──────────────────────────────────────────────
/**
 * TaskItem — одна задача в списке.
 *
 * Пропсы:
 *  @param {object}   task     — объект задачи {id, text, done, cat, createdAt}
 *  @param {Function} onToggle — переключить статус
 *  @param {Function} onRemove — удалить задачу
 */
function TaskItem({ task, onToggle, onRemove }) {
  const catInfo = CATEGORIES.find((c) => c.id === task.cat) || CATEGORIES[4];

  return (
    <div className={`task-item ${task.done ? 'done' : ''}`}>
      {/* Чекбокс */}
      <button
        className={`check-btn ${task.done ? 'checked' : ''}`}
        onClick={() => onToggle(task.id)}
        aria-label={task.done ? 'Отметить активной' : 'Отметить выполненной'}
        title={task.done ? 'Отметить активной' : 'Отметить выполненной'}
      />

      {/* Тело задачи */}
      <div className="task-body">
        <div className="task-text">{task.text}</div>
        <div className="task-meta">
          {/* Дата создания */}
          <span className="task-date">{formatDate(task.createdAt)}</span>

          {/* Статус */}
          <span className={`task-status ${task.done ? 'status-done' : 'status-active'}`}>
            {task.done ? '✓ выполнено' : '⭕ не выполнено'}
          </span>

          {/* Категория/тег */}
          <span className={`task-cat ${catInfo.cls}`}>{catInfo.label}</span>
        </div>
      </div>

      {/* Кнопка удаления */}
      <button
        className="delete-btn"
        onClick={() => onRemove(task.id)}
        aria-label="Удалить задачу"
        title="Удалить"
      >
        ×
      </button>
    </div>
  );
}

// ── TaskList ──────────────────────────────────────────────
/**
 * TaskList — список задач + пустое состояние.
 *
 * Пропсы:
 *  @param {Array}    tasks      — отфильтрованный массив задач
 *  @param {string}   search     — строка поиска (для пустого состояния)
 *  @param {number}   totalTasks — всего задач (для пустого состояния)
 *  @param {Function} onToggle   — переключить статус
 *  @param {Function} onRemove   — удалить задачу
 *  @param {string}   filter     — текущий фильтр
 */
function TaskList({ tasks, search, totalTasks, onToggle, onRemove, filter }) {
  // Определяем текст для пустого состояния
  const emptyIcon = search ? '[ ? ]' : totalTasks === 0 ? '[ ]' : '[ — ]';
  const emptyText = search
    ? 'Задачи не найдены'
    : totalTasks === 0
    ? 'Список пуст'
    : 'Нет задач';
  const emptySub = search
    ? `По запросу «${search}»`
    : totalTasks === 0
    ? 'Добавьте первую задачу выше'
    : 'Попробуйте другой фильтр';

  return (
    <>
      {/* Заголовок секции */}
      <div className="section-label">
        Задачи ({tasks.length})
      </div>

      {/* Пустое состояние */}
      {tasks.length === 0 ? (
        <div className="empty" role="status">
        <div className="empty-icon-text">{emptyIcon}</div>
          <div className="empty-text">{emptyText}</div>
          <div className="empty-sub">{emptySub}</div>
        </div>
      ) : (
        /* Рендеринг списка задач */
        <div className="task-list">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onRemove={onRemove}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default TaskList;
