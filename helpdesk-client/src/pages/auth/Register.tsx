import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Register.css';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.name.trim()) {
      setError('נא להזין שם מלא');
      return;
    }

    if (!formData.email.trim()) {
      setError('נא להזין כתובת אימייל');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('כתובת אימייל לא תקינה');
      return;
    }

    if (!formData.password) {
      setError('נא להזין סיסמה');
      return;
    }

    if (formData.password.length < 6) {
      setError('הסיסמה חייבת להכיל לפחות 6 תווים');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('הסיסמאות אינן תואמות');
      return;
    }

    setIsLoading(true);

    try {
      // Register request
      await axios.post('http://localhost:4000/auth/register', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      // Success - redirect to login
      alert('ההרשמה בוצעה בהצלחה! כעת תועבר לדף ההתחברות');
      navigate('/login');
    } catch (err: any) {
      setError(err.response?.data?.message || 'ההרשמה נכשלה. נסה שנית.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <div className="register-header">
          <h1>🎫 Helpdesk</h1>
          <h2>הרשמה למערכת</h2>
          <p>צור חשבון חדש להתחיל להשתמש במערכת</p>
        </div>

        <form onSubmit={handleSubmit} className="register-form">
          {error && (
            <div className="error-message">
              <span>⚠️</span>
              {error}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="name">שם מלא</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="הכנס שם מלא"
              disabled={isLoading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">אימייל</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              disabled={isLoading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">סיסמה</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="לפחות 6 תווים"
              disabled={isLoading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">אימות סיסמה</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="הכנס סיסמה שוב"
              disabled={isLoading}
            />
          </div>

          <button type="submit" className="register-button" disabled={isLoading}>
            {isLoading ? 'רושם...' : 'הרשם'}
          </button>
        </form>

        <div className="register-footer">
          <p>
            כבר יש לך חשבון?{' '}
            <button 
              onClick={() => navigate('/login')} 
              className="link-button"
              disabled={isLoading}
            >
              התחבר כאן
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
