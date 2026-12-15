
function TaskStats({ tasks }) {
    const total = tasks.length
  
    const completed = tasks.filter(
      (task) => task.completed
    ).length
  
    const pending = total - completed
  
    const highPriority = tasks.filter(
      (task) => task.priority === 'high' && !task.completed
    ).length
  
    const percentage = total === 0
      ? 0
      : Math.round((completed / total) * 100)
  
    return (
      <section className="task-stats">
  
        <div className="stats-grid">
  
          <div className="stat-card stat-total">
            <div className="stat-top">
              <span>Toplam görev</span>
              <span className="stat-icon" aria-hidden="true">▤</span>
            </div>
            <strong>{total}</strong>
            <small>Tüm görevleriniz</small>
          </div>
  
          <div className="stat-card stat-completed">
            <div className="stat-top">
              <span>Tamamlanan</span>
              <span className="stat-icon" aria-hidden="true">✓</span>
            </div>
            <strong>{completed}</strong>
            <small>Başarıyla bitirilen</small>
          </div>
  
          <div className="stat-card stat-pending">
            <div className="stat-top">
              <span>Bekleyen</span>
              <span className="stat-icon" aria-hidden="true">◷</span>
            </div>
            <strong>{pending}</strong>
            <small>Tamamlanmayı bekleyen</small>
          </div>
  
          <div className="stat-card stat-high">
            <div className="stat-top">
              <span>Yüksek öncelikli</span>
              <span className="stat-icon" aria-hidden="true">⚑</span>
            </div>
            <strong>{highPriority}</strong>
            <small>Öncelikli bekleyen görevler</small>
          </div>
  
        </div>
  
        <div className="progress-card">
          <div className="progress-header">
            <span>Genel tamamlanma oranı</span>
            <strong>%{percentage}</strong>
          </div>
  
          <div
            className="progress-track"
            role="progressbar"
            aria-label="Görev tamamlanma oranı"
            aria-valuenow={percentage}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="progress-fill"
              style={{ width: `${percentage}%` }}
            />
          </div>
  
          <p className="progress-description">
            {total} görevden {completed} tanesi tamamlandı.
          </p>
        </div>
  
      </section>
    )
  }
  
  export default TaskStats
  