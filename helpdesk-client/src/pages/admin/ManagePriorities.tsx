import { useEffect, useState } from 'react';
import { ticketService } from '../../services/ticketService';
import './ManagePriorities.css';

interface Priority {
  id: number;
  name: string;
}

const ManagePriorities = () => {
  const [priorities, setPriorities] = useState<Priority[]>([]);
  const [newPriorityName, setNewPriorityName] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Load priorities
  useEffect(() => {
    loadPriorities();
  }, []);

  const loadPriorities = async () => {
    try {
      setIsLoading(true);
      const data = await ticketService.getPriorities();
      setPriorities(data);
      setIsLoading(false);
    } catch (err: any) {
      setError(err.response?.data?.message || 'שגיאה בטעינת דחיפויות');
      setIsLoading(false);
    }
  };

  const handleCreatePriority = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPriorityName.trim()) return;

    try {
      setError('');
      await ticketService.createPriority(newPriorityName.trim());
      setSuccessMessage('דחיפות נוצרה בהצלחה');
      setNewPriorityName('');
      
      // Reload priorities
      await loadPriorities();
      
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'שגיאה ביצירת דחיפות');
    }
  };

  if (isLoading) {
    return (
      <div className="manage-priorities-container">
        <div className="loading">טוען...</div>
      </div>
    );
  }

  return (
    <div className="manage-priorities-container">
      <div className="page-header">
        <h1>ניהול דחיפויות</h1>
        <p className="page-description">הוסף והצג רמות דחיפות למערכת</p>
      </div>

      {successMessage && <div className="success-message">{successMessage}</div>}
      {error && <div className="error-message">{error}</div>}

      <div className="content-grid">
        {/* Create Form */}
        <div className="create-card">
          <h2>צור דחיפות חדשה</h2>
          <form onSubmit={handleCreatePriority}>
            <div className="form-group">
              <label htmlFor="priorityName">שם הדחיפות:</label>
              <input
                type="text"
                id="priorityName"
                value={newPriorityName}
                onChange={(e) => setNewPriorityName(e.target.value)}
                placeholder="לדוגמה: נמוכה, בינונית, גבוהה, דחופה"
                required
              />
            </div>
            <button type="submit" className="btn-primary">
              הוסף דחיפות
            </button>
          </form>
        </div>

        {/* List */}
        <div className="list-card">
          <h2>דחיפויות קיימות ({priorities.length})</h2>
          <div className="priorities-list">
            {priorities.length === 0 ? (
              <p className="empty-message">אין דחיפויות במערכת</p>
            ) : (
              priorities.map((priority) => (
                <div key={priority.id} className="priority-item">
                  <span className="priority-id">#{priority.id}</span>
                  <span className="priority-name">{priority.name}</span>
                  <span className={`priority-badge badge-${priority.name.toLowerCase()}`}>
                    {priority.name}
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

export default ManagePriorities;
