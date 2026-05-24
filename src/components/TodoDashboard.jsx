import { useState, useEffect } from 'react';
import TodoItem from './TodoItem';

export default function TodoDashboard({ username, onLogout }) {
  // Pre-seed some beautiful mock tasks if none exist to make it immediately visually pleasing
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem(`todo_list_${username}`);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing todos', e);
      }
    }
    return [
      { id: 1, text: '💡 Learn React Hooks (useState & useEffect)', completed: true },
      { id: 2, text: '✨ Build a premium glassmorphic user interface', completed: true },
      { id: 3, text: '🚀 Launch the Taskuuu application on Vite', completed: false },
      { id: 4, text: '✍️ Add my personal daily milestones', completed: false },
    ];
  });

  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState('');

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(`todo_list_${username}`, JSON.stringify(todos));
  }, [todos, username]);

  const handleAddTodo = (e) => {
    e.preventDefault();
    setError('');

    const trimmedValue = inputValue.trim();
    if (!trimmedValue) {
      setError('Task title cannot be empty.');
      return;
    }

    if (trimmedValue.length > 80) {
      setError('Keep tasks under 80 characters for optimal spacing.');
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: trimmedValue,
      completed: false,
    };

    setTodos([newTodo, ...todos]);
    setInputValue('');
  };

  const handleToggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleClearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  // Calculations for Stats
  const totalCount = todos.length;
  const completedCount = todos.filter((todo) => todo.completed).length;
  const progressPercent = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  // Filters logic
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

  return (
    <div className="glass-panel">
      {/* Header Area */}
      <div className="dashboard-header">
        <div className="user-profile">
          <span className="user-subtitle">Dashboard</span>
          <h2 style={{ fontSize: '1.6rem', marginTop: '2px' }}>
            Hello, {capitalize(username)}!
          </h2>
        </div>
        <button className="btn-secondary" onClick={onLogout} aria-label="Sign out">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Logout
        </button>
      </div>

      {/* Progress & Statistics */}
      <div className="stats-card">
        <div className="stats-info">
          <span>Task Progress</span>
          <span className="stats-number">
            {completedCount} of {totalCount} completed ({progressPercent}%)
          </span>
        </div>
        <div className="progress-bar-container">
          <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
        </div>
      </div>

      {/* Input Group */}
      <form onSubmit={handleAddTodo} noValidate style={{ marginBottom: '24px' }}>
        <div className="input-group" style={{ marginBottom: '0' }}>
          <div className="input-wrapper">
            <input
              type="text"
              className="form-input"
              style={{ paddingRight: '60px' }}
              placeholder="What needs to be accomplished today?"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                if (error) setError('');
              }}
              required
            />
            <button
              type="submit"
              className="btn-primary"
              style={{
                position: 'absolute',
                right: '4px',
                top: '4px',
                bottom: '4px',
                width: 'auto',
                padding: '0 16px',
                borderRadius: '8px',
                fontSize: '0.9rem',
                boxShadow: 'none',
              }}
              aria-label="Add new todo"
            >
              Add
            </button>
          </div>
        </div>
        {error && (
          <div className="validation-error">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span>{error}</span>
          </div>
        )}
      </form>

      {/* Navigation and Filters */}
      <div className="filters-container">
        <button
          className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button
          className={`filter-tab ${filter === 'active' ? 'active' : ''}`}
          onClick={() => setFilter('active')}
        >
          Active
        </button>
        <button
          className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </div>

      {/* Todo List Area */}
      <div className="todo-list-container">
        {filteredTodos.length > 0 ? (
          filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggleTodo}
              onDelete={handleDeleteTodo}
            />
          ))
        ) : (
          <div className="empty-placeholder">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="8" y1="12" x2="16" y2="12" />
            </svg>
            <span>
              {filter === 'completed'
                ? 'No completed tasks yet. Keep moving forward!'
                : filter === 'active'
                ? 'All clear! No pending active items.'
                : 'Your todo workspace is empty. Create a task!'}
            </span>
          </div>
        )}
      </div>

      {/* Dashboard Footer / Clear Completed Action */}
      {completedCount > 0 && (
        <div
          style={{
            marginTop: '20px',
            display: 'flex',
            justifyContent: 'flex-end',
            animation: 'fadeInUp 0.25s ease',
          }}
        >
          <button
            className="btn-secondary"
            onClick={handleClearCompleted}
            style={{
              fontSize: '0.8rem',
              padding: '6px 12px',
              borderRadius: '6px',
              color: 'var(--text-secondary)',
              borderColor: 'rgba(255,255,255,0.06)',
            }}
          >
            Clear Completed
          </button>
        </div>
      )}
    </div>
  );
}
