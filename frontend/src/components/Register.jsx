import { useState } from 'react';
import axios from 'axios';
import { saveAuthData } from '../utils/auth';

function Register({ serverUrl, onAuthSuccess, onSwitch }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async event => {
    event.preventDefault();
    setError('');
    setSuccess('');

    try {
      const response = await axios.post(`${serverUrl}/api/auth/register`, { name, email, password });
      saveAuthData(response.data);
      setSuccess('Registration successful. Redirecting to chat...');
      onAuthSuccess(response.data.user);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="auth-card">
      <h2>Register</h2>
      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Your name"
            required
          />
        </div>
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
            placeholder="Create a password"
            required
          />
        </div>
        <div className="button-row">
          <button type="submit" className="primary">Create Account</button>
          <button type="button" className="secondary" onClick={onSwitch}>
            Back to Login
          </button>
        </div>
      </form>
    </div>
  );
}

export default Register;
