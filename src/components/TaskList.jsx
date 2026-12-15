
import { useState } from 'react'
import TaskItem from './TaskItem.jsx'

function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const completedCount = tasks.filter((task) => task.completed).length
  const pendingCount = tasks.length - completedCount

  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'completed' && task.completed) ||
      (filter === 'pending' && !task.completed)

    const searchText = search.trim().toLocaleLowerCase('tr')

    const matchesSearch =
      task.title.toLocaleLowerCase('tr').includes(searchText) ||
      (task.description || '').toLocaleLowerCase('tr').includes(searchText)

    return matchesFilter && matchesSearch
  })

  return (
    <section className="task-list" aria-label="Görev listesi">
      <div className="task-list-header">
        <h2>Görevler</h2>
        <p>
          {tasks.length} görev
          {tasks.length > 0 ? ` · ${completedCount} tamamlandı` : ''}
        </p>
      </div>

      <input
        type="search"
        className="search-input"
        placeholder="Görev ara..."
        aria-label="Görev ara"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <div className="task-filters">
        <button
          type="button"
          className={filter === 'all' ? 'filter-button active' : 'filter-button'}
          onClick={() => setFilter('all')}
          aria-pressed={filter === 'all'}
        >
          Tümü ({tasks.length})
        </button>

        <button
          type="button"
          className={filter === 'pending' ? 'filter-button active' : 'filter-button'}
          onClick={() => setFilter('pending')}
          aria-pressed={filter === 'pending'}
        >
          Bekleyen ({pendingCount})
        </button>

        <button
          type="button"
          className={filter === 'completed' ? 'filter-button active' : 'filter-button'}
          onClick={() => setFilter('completed')}
          aria-pressed={filter === 'completed'}
        >
          Tamamlanan ({completedCount})
        </button>
      </div>

      {filteredTasks.length === 0 ? (
        <p className="empty-state">
          {tasks.length === 0
            ? 'Henüz görev yok. Yukarıdaki formdan yeni bir görev ekleyin.'
            : 'Aramanıza veya filtreye uygun görev bulunamadı.'}
        </p>
      ) : (
        <div className="task-items">
          {filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleTask={onToggleTask}
              onDeleteTask={onDeleteTask}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default TaskList
