import { useState } from 'react';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }

    // Simulated local authentication: accepts admin/password (or any valid username/password)
    if (username.trim().toLowerCase() === 'admin' && password === 'password') {
      onLogin(username.trim());
    } else {
      setError('Invalid username or password. (Hint: use admin / password)');
    }
  };

  return (
    <div className="glass-panel" style={{ maxWidth: '440px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h1>Taskuuu</h1>
        <p style={{ marginTop: '6px' }}>Flow into focus. Sign in to your workspace.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="input-group">
          <label className="input-label" htmlFor="username">
            Username
          </label>
          <div className="input-wrapper">
            <input
              type="text"
              id="username"
              className="form-input"
              placeholder="e.g. admin"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="input-group" style={{ marginBottom: '16px' }}>
          <label className="input-label" htmlFor="password">
            Password
          </label>
          <div className="input-wrapper">
            <input
              type="password"
              id="password"
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </div>

        {error && (
          <div className="validation-error" style={{ marginBottom: '24px' }}>
            <svg
              width="16"
              height="16"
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

        <button type="submit" className="btn-primary" style={{ width: '100%' }}>
          Continue to Dashboard
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </form>

      <div
        style={{
          marginTop: '32px',
          paddingTop: '20px',
          borderTop: '1px solid var(--border-glass)',
          textAlign: 'center',
          fontSize: '0.85rem',
          color: 'var(--text-muted)',
        }}
      >
        <span style={{ fontWeight: '500', color: 'var(--text-secondary)' }}>Demo Account:</span>
        <div style={{ marginTop: '4px' }}>
          <code>admin</code> / <code>password</code>
        </div>
      </div>
    </div>
  );
}
