import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import type { RootState } from '../../store/store';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useSelector((state: RootState) => state.auth);

  const getRoleMessage = () => {
    switch (user?.role) {
      case 'admin':
        return 'ברוך הבא, מנהל! יש לך גישה מלאה למערכת.';
      case 'agent':
        return 'ברוך הבא, נציג! תוכל לראות ולטפל בטיקטים שהוקצו לך.';
      case 'customer':
        return 'ברוך הבא! תוכל לפתוח ולעקוב אחר הטיקטים שלך.';
      default:
        return 'ברוך הבא למערכת Helpdesk!';
    }
  };

  const getRoleActions = () => {
    switch (user?.role) {
      case 'admin':
        return (
          <>
            <Link to="/tickets" className="dashboard-card">
              <h3>כל הטיקטים</h3>
              <p>צפייה וניהול כל הטיקטים במערכת</p>
            </Link>
            <Link to="/admin/statuses" className="dashboard-card">
              <h3>ניהול סטטוסים</h3>
              <p>הוסף והצג סטטוסים למערכת</p>
            </Link>
            <Link to="/admin/priorities" className="dashboard-card">
              <h3>ניהול דחיפויות</h3>
              <p>הוסף והצג רמות דחיפות</p>
            </Link>
          </>
        );
      case 'agent':
        return (
          <Link to="/tickets" className="dashboard-card">
            <h3>הטיקטים שלי</h3>
            <p>צפייה בטיקטים שהוקצו אליך</p>
          </Link>
        );
      case 'customer':
        return (
          <>
            <Link to="/tickets" className="dashboard-card">
              <h3>הטיקטים שלי</h3>
              <p>צפייה בכל הטיקטים שפתחת</p>
            </Link>
            <Link to="/tickets/new" className="dashboard-card primary">
              <h3>פתח טיקט חדש</h3>
              <p>צור פניה חדשה למערכת</p>
            </Link>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>לוח בקרה</h1>
        <p className="user-greeting">
          שלום, {user?.name || user?.email}
        </p>
      </div>

      <div className="dashboard-message">
        <p>{getRoleMessage()}</p>
      </div>

      <div className="dashboard-actions">
        {getRoleActions()}
      </div>
    </div>
  );
};

export default Dashboard;