import TodoItem from './TodoItem'

function TodoList({ todos, onToggle, onDelete }) {
    if (todos.length === 0) {
        return (
            <div style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-secondary)' }}>
                <p>No todos yet. Add one above!</p>
            </div>
        )
    }

    return (
        <div style={{ marginTop: '2rem' }}>
            {todos.map(todo => (
                <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
            ))}
        </div>
    )
}

export default TodoList
