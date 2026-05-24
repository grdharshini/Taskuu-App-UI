import { useState, useEffect } from 'react';
import Login from './components/Login';
import TodoDashboard from './components/TodoDashboard';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user session on initial render
  useEffect(() => {
    const savedSession = localStorage.getItem('todo_auth_user');
    if (savedSession) {
      setUser(savedSession);
    }
    setLoading(false);
  }, []);

  const handleLogin = (username) => {
    localStorage.setItem('todo_auth_user', username);
    setUser(username);
  };

  const handleLogout = () => {
    localStorage.removeItem('todo_auth_user');
    setUser(null);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100svh' }}>
        <p style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          Configuring workspace...
        </p>
      </div>
    );
  }

  return (
    <>
      {user ? (
        <TodoDashboard username={user} onLogout={handleLogout} />
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </>
  );
}
