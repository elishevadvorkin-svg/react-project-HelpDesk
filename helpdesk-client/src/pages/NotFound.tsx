import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div style={{
      textAlign: 'center',
      padding: '100px 20px',
      direction: 'rtl'
    }}>
      <h1 style={{ fontSize: '72px', margin: '0', color: '#667eea' }}>404</h1>
      <h2 style={{ fontSize: '32px', color: '#333', marginBottom: '20px' }}>
        הדף לא נמצא
      </h2>
      <p style={{ fontSize: '18px', color: '#666', marginBottom: '30px' }}>
        הדף שחיפשת אינו קיים במערכת
      </p>
      <Link
        to="/dashboard"
        style={{
          display: 'inline-block',
          padding: '12px 32px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '8px',
          fontSize: '16px',
          fontWeight: '600'
        }}
      >
        חזרה לדף הבית
      </Link>
    </div>
  );
};

export default NotFound;