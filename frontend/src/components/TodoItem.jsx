import { Trash2, Check, Circle } from 'lucide-react'

function TodoItem({ todo, onToggle, onDelete }) {
    return (
        <div
            style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1rem',
                backgroundColor: 'var(--bg-primary)',
                marginBottom: '0.5rem',
                borderRadius: 'var(--radius)',
                border: '1px solid var(--border)',
                transition: 'all 0.2s'
            }}
        >
            <div
                style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', flex: 1 }}
                onClick={() => onToggle(todo.id, todo.completed)}
            >
                {todo.completed ? (
                    <Check style={{ color: 'var(--success)', marginRight: '0.75rem' }} />
                ) : (
                    <Circle style={{ color: 'var(--text-secondary)', marginRight: '0.75rem' }} />
                )}
                <span
                    style={{
                        textDecoration: todo.completed ? 'line-through' : 'none',
                        color: todo.completed ? 'var(--text-secondary)' : 'var(--text-primary)',
                        fontSize: '1.1rem'
                    }}
                >
                    {todo.title}
                </span>
            </div>
            <button
                onClick={() => onDelete(todo.id)}
                style={{
                    background: 'transparent',
                    color: 'var(--danger)',
                    padding: '0.5rem',
                    borderRadius: 'var(--radius)'
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
                <Trash2 size={20} />
            </button>
        </div>
    )
}

export default TodoItem
