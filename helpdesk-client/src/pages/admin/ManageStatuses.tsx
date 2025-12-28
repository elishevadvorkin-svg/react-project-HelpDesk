import { useEffect, useState } from 'react';
import { ticketService } from '../../services/ticketService';
import './ManageStatuses.css';

interface Status {
  id: number;
  name: string;
}

const ManageStatuses = () => {
  const [statuses, setStatuses] = useState<Status[]>([]);
  const [newStatusName, setNewStatusName] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Load statuses
  useEffect(() => {
    loadStatuses();
  }, []);

  const loadStatuses = async () => {
    try {
      setIsLoading(true);
      const data = await ticketService.getStatuses();
      setStatuses(data);
      setIsLoading(false);
    } catch (err: any) {
      setError(err.response?.data?.message || 'שגיאה בטעינת סטטוסים');
      setIsLoading(false);
    }
  };

  const handleCreateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStatusName.trim()) return;

    try {
      setError('');
      await ticketService.createStatus(newStatusName.trim());
      setSuccessMessage('סטטוס נוצר בהצלחה');
      setNewStatusName('');
      
      // Reload statuses
      await loadStatuses();
      
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'שגיאה ביצירת סטטוס');
    }
  };

  if (isLoading) {
    return (
      <div className="manage-statuses-container">
        <div className="loading">טוען...</div>
      </div>
    );
  }

  return (
    <div className="manage-statuses-container">
      <div className="page-header">
        <h1>ניהול סטטוסים</h1>
        <p className="page-description">הוסף והצג סטטוסים למערכת</p>
      </div>

      {successMessage && <div className="success-message">{successMessage}</div>}
      {error && <div className="error-message">{error}</div>}

      <div className="content-grid">
        {/* Create Form */}
        <div className="create-card">
          <h2>צור סטטוס חדש</h2>
          <form onSubmit={handleCreateStatus}>
            <div className="form-group">
              <label htmlFor="statusName">שם הסטטוס:</label>
              <input
                type="text"
                id="statusName"
                value={newStatusName}
                onChange={(e) => setNewStatusName(e.target.value)}
                placeholder="לדוגמה: בטיפול, ממתין, סגור"
                required
              />
            </div>
            <button type="submit" className="btn-primary">
              הוסף סטטוס
            </button>
          </form>
        </div>

        {/* List */}
        <div className="list-card">
          <h2>סטטוסים קיימים ({statuses.length})</h2>
          <div className="statuses-list">
            {statuses.length === 0 ? (
              <p className="empty-message">אין סטטוסים במערכת</p>
            ) : (
              statuses.map((status) => (
                <div key={status.id} className="status-item">
                  <span className="status-id">#{status.id}</span>
                  <span className="status-name">{status.name}</span>
                  <span className={`status-badge badge-${status.name.toLowerCase()}`}>
                    {status.name}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageStatuses;
