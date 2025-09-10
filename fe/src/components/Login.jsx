import React, { useState } from 'react';
import { login as apiLogin } from '../utils/api.js';
import { useAuth } from '../contexts/AuthContext.jsx';

export default function Login() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr(null);
    if (!email.trim()) {
      setErr('Email is required');
      return;
    }
    try {
      setLoading(true);
      const { token, user } = await apiLogin(email.trim());
      login(token, user.email);
    } catch (e) {
      setErr('Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-bg">
      <form className="login-card" onSubmit={handleSubmit} autoComplete="on">
        <div className="login-logo" aria-label="App Logo">
          {/* Replace below with your logo if available */}
          <span role="img" aria-label="Shape">🔷</span>
        </div>
        <h2 className="login-title">Sign in to Shape Layout Generator</h2>
        <label htmlFor="email" className="login-label" style={{textAlign:"center"}}>Email</label>
        <input
          id="email"
          className="login-input"
          type="email"
          placeholder="enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoFocus
          required
        />
        {err && <div className="error">{err}</div>}
        <button className="login-btn" type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
        {/* <div className="login-hint">
          <span>Don't have an account? <a href="#" tabIndex={-1}>Contact admin</a></span>
        </div> */}
      </form>
    </div>
  );
}

