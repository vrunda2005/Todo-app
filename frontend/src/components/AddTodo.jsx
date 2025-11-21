import { useState } from 'react'
import { Plus } from 'lucide-react'

function AddTodo({ onAdd }) {
    const [title, setTitle] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!title.trim()) return
        onAdd(title)
        setTitle('')
    }

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.5rem' }}>
            <input
                type="text"
                placeholder="Add a new todo..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{
                    flex: 1,
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius)',
                    border: '1px solid var(--border)',
                    backgroundColor: 'var(--bg-primary)',
                    color: 'var(--text-primary)',
                    fontSize: '1rem'
                }}
            />
            <button
                type="submit"
                style={{
                    backgroundColor: 'var(--accent)',
                    color: 'white',
                    padding: '0 1.5rem',
                    borderRadius: 'var(--radius)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--accent-hover)'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--accent)'}
            >
                <Plus size={24} />
            </button>
        </form>
    )
}

export default AddTodo
