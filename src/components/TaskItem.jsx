
function TaskItem({ task, onToggleTask, onDeleteTask }) {
  const priorityLabels = {
    low: 'Düşük öncelik',
    medium: 'Orta öncelik',
    high: 'Yüksek öncelik',
  }

  const priority = task.priority || 'medium'

  return (
    <article className={task.completed ? 'task-item is-completed' : 'task-item'}>
      <label className="task-check">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleTask(task.id)}
        />
        <span className="visually-hidden">
          {task.completed ? 'Tamamlandı olarak kaldır' : 'Tamamlandı olarak işaretle'}
        </span>
      </label>

      <div className="task-body">
        <h2 className="task-title">{task.title}</h2>

        {task.description ? (
          <p className="task-description">{task.description}</p>
        ) : null}

        <span className={`priority-badge priority-${priority}`}>
          {priorityLabels[priority]}
        </span>

        {task.completed ? (
          <p className="task-status">Tamamlandı</p>
        ) : null}
      </div>

      <button
        type="button"
        className="delete-button"
        onClick={() => onDeleteTask(task.id)}
      >
        Sil
      </button>
    </article>
  )
}

export default TaskItem
