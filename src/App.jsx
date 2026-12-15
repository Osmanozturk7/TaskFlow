
import { useState, useEffect } from 'react'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'
import TaskStats from './components/TaskStats.jsx'
import './App.css'

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('taskflow-tasks')
      return savedTasks ? JSON.parse(savedTasks) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('taskflow-tasks', JSON.stringify(tasks))
  }, [tasks])

  function addTask(title, description, priority = 'medium') {
    setTasks((currentTasks) => [
      {
        id: crypto.randomUUID(),
        title,
        description,
        priority,
        completed: false,
      },
      ...currentTasks,
    ])
  }

  function toggleTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task,
      ),
    )
  }

  function deleteTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId)
    )
  }

  return (
    <div className="app">

      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              TF
            </span>
            <span className="brand-name">TaskFlow</span>
          </div>

          <span className="header-label">
            Görev Yönetim Paneli
          </span>
        </div>
      </header>

      <main className="main">

        <section className="intro">
          <p className="eyebrow">Kişisel çalışma alanı</p>
          <h1>Görevlerinizi yönetin.</h1>
          <p className="intro-description">
            Planlayın, önceliklendirin ve hedeflerinize ulaşın.
          </p>
        </section>

        <TaskStats tasks={tasks} />

        <div className="dashboard-grid">

          <section className="form-panel">
            <h2 className="panel-title">Yeni görev oluştur</h2>

            <p className="panel-description">
              Yapılacak işlerinizi planlamaya başlayın.
            </p>

            <TaskForm onAddTask={addTask} />
          </section>

          <section className="list-panel">
            <TaskList
              tasks={tasks}
              onToggleTask={toggleTask}
              onDeleteTask={deleteTask}
            />
          </section>

        </div>

        <footer className="footer">
          <span>TaskFlow</span>
          <span>Planla. Odaklan. Tamamla.</span>
        </footer>

      </main>
    </div>
  )
}

export default App
