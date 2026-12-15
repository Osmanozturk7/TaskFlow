
import { useState } from 'react'

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')

  function handleSubmit(event) {
    event.preventDefault()

    const nextTitle = title.trim()
    const nextDescription = description.trim()

    if (!nextTitle) {
      return
    }

    onAddTask(nextTitle, nextDescription, priority)

    setTitle('')
    setDescription('')
    setPriority('medium')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label className="field">
        <span>Başlık</span>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Görevin adı"
          required
        />
      </label>

      <label className="field">
        <span>Açıklama</span>
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="İsteğe bağlı kısa not"
          rows={3}
        />
      </label>

      <label className="field">
        <span>Görev önceliği</span>
        <select
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
        >
          <option value="low">Düşük</option>
          <option value="medium">Orta</option>
          <option value="high">Yüksek</option>
        </select>
      </label>

      <button type="submit" className="primary-button">
        Görev ekle
      </button>
    </form>
  )
}

export default TaskForm
