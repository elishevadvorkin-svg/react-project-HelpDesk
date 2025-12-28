import { useState } from 'react';
import type { FormEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from '../../store/slices/authSlice';
import type { AppDispatch, RootState } from '../../store/store';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { isLoading, error } = useSelector((state: RootState) => state.auth);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const result = await dispatch(login({ email, password }));
    
    // If login successful, navigate to dashboard
    if (login.fulfilled.match(result)) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Helpdesk System</h1>
        <h2>התחברות</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">אימייל:</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isLoading}
              placeholder="example@email.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">סיסמה:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isLoading}
              placeholder="הכנס סיסמא"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" disabled={isLoading} className="login-btn">
            {isLoading ? 'מתחבר...' : 'התחבר'}
          </button>
        </form>

        <div className="register-link">
          <p>
            עדיין אין לך חשבון?{' '}
            <button 
              onClick={() => navigate('/register')} 
              className="link-button"
            >
              הירשם כאן
            </button>
          </p>
        </div>

        <div className="demo-users">
          <h4>משתמשי דמו לבדיקה:</h4>
          <ul>
            <li><strong>Admin:</strong> admin@example.com / password</li>
            <li><strong>Agent:</strong> agent@example.com / password</li>
            <li><strong>Customer:</strong> customer@example.com / password</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Login;