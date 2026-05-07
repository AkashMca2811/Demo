import { useState } from 'react';
import axios from 'axios';
import { saveAuthData } from '../utils/auth';

function Login({ serverUrl, onAuthSuccess, onSwitch }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async event => {
    event.preventDefault();
    setError('');

    try {
      const response = await axios.post(`${serverUrl}/api/auth/login`, { email, password });
      saveAuthData(response.data);
      onAuthSuccess(response.data.user);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    }
  };

  return (
    <div className="auth-card">
      <h2>Login</h2>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
        </div>
        <div className="button-row">
          <button type="submit" className="primary">Log In</button>
          <button type="button" className="secondary" onClick={onSwitch}>
            Register
          </button>
        </div>
      </form>
    </div>
  );
}

export default Login;
