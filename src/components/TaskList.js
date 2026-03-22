import React from 'react';
import { CATEGORIES } from '../App';
import './TaskList.css';

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleString('ru', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function TaskItem({ task, onToggle, onRemove }) {
  const catInfo = CATEGORIES.find((c) => c.id === task.cat) || CATEGORIES[4];

  return (
    <div className={`task-item ${task.done ? 'done' : ''}`}>
      <button
        className={`check-btn ${task.done ? 'checked' : ''}`}
        onClick={() => onToggle(task.id)}
        aria-label={task.done ? 'Отметить активной' : 'Отметить выполненной'}
      />
      <div className="task-body">
        <div className="task-text">{task.text}</div>
        <div className="task-meta">
          <span className="task-date">{formatDate(task.createdAt)}</span>
          <span className={`task-status ${task.done ? 'status-done' : 'status-active'}`}>
            {task.done ? '✓ выполнено' : '⭕ не выполнено'}
          </span>
          <span className={`task-cat ${catInfo.cls}`}>{catInfo.label}</span>
        </div>
      </div>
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

function TaskList({ tasks, search, totalTasks, onToggle, onRemove }) {
  const emptyIcon = search ? '[ ? ]' : totalTasks === 0 ? '[ ]' : '[ — ]';
  const emptyText = search ? 'Задачи не найдены' : totalTasks === 0 ? 'Список пуст' : 'Нет задач';
  const emptySub  = search ? `По запросу «${search}»` : totalTasks === 0 ? 'Добавьте первую задачу выше' : 'Попробуйте другой фильтр';

  return (
    <>
      <div className="section-label">Задачи ({tasks.length})</div>

      {tasks.length === 0 ? (
        <div className="empty" role="status">
          <div className="empty-icon-text">{emptyIcon}</div>
          <div className="empty-text">{emptyText}</div>
          <div className="empty-sub">{emptySub}</div>
        </div>
      ) : (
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
