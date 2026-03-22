import React from 'react';
import './Stats.css';

/**
 * Stats — статистика задач + прогресс-бар выполнения.
 *
 * Пропсы:
 *  @param {number} total  — всего задач
 *  @param {number} active — активных задач
 *  @param {number} done   — выполненных задач
 *  @param {number} pct    — процент выполнения (0–100)
 */
function Stats({ total, active, done, pct }) {
  return (
    <>
      {/* Карточки статистики */}
      <div className="stats-row">
        <div className="stat-card total">
          <div className="stat-num">{total}</div>
          <div className="stat-label">Всего</div>
        </div>
        <div className="stat-card active">
          <div className="stat-num">{active}</div>
          <div className="stat-label">Активных</div>
        </div>
        <div className="stat-card done">
          <div className="stat-num">{done}</div>
          <div className="stat-label">Готово</div>
        </div>
      </div>

      {/* Прогресс-бар (отображается только когда есть задачи) */}
      {total > 0 && (
        <div className="progress-wrap">
          <div className="progress-header">
            <span className="progress-title">Прогресс выполнения</span>
            <span className="progress-pct">{pct}%</span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${pct}%` }}
              role="progressbar"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
        </div>
      )}
    </>
  );
}

export default Stats;
