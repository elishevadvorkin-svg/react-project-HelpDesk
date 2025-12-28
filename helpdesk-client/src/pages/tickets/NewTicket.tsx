import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ticketService } from '../../services/ticketService';
import './NewTicket.css';

interface Priority {
  id: number;
  name: string;
}

const NewTicket = () => {
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [priorityId, setPriorityId] = useState<number>(1);
  const [priorities, setPriorities] = useState<Priority[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Load priorities
    const loadPriorities = async () => {
      try {
        const data = await ticketService.getPriorities();
        setPriorities(data);
        if (data.length > 0) {
          setPriorityId(data[0].id);
        }
      } catch (err) {
        console.error('Failed to load priorities:', err);
      }
    };
    loadPriorities();
  }, []); 

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await ticketService.createTicket({
        subject,
        description,
        priority_id: priorityId,
      });
      
      // Success - redirect to tickets list
      navigate('/tickets');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create ticket');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="new-ticket-container">
      <div className="new-ticket-box">
        <h1>פתיחת טיקט חדש</h1>
        <p className="subtitle">מלא את הפרטים ליצירת פניה חדשה</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="subject">נושא הפניה *</label>
            <input
              type="text"
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
              disabled={isLoading}
              placeholder="לדוגמה: בעיה בהתחברות למערכת"
              maxLength={200}
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">תיאור מפורט *</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              disabled={isLoading}
              placeholder="תאר את הבעיה או הבקשה בפירוט..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="priority">דחיפות *</label>
            <select
              id="priority"
              value={priorityId}
              onChange={(e) => setPriorityId(Number(e.target.value))}
              disabled={isLoading}
            >
              {priorities.map((priority) => (
                <option key={priority.id} value={priority.id}>
                  {priority.name}
                </option>
              ))}
            </select>
          </div>

          {error && <div className="error-message">{error}</div>}

          <div className="form-actions">
            <button
              type="button"
              onClick={() => navigate('/tickets')}
              className="btn btn-secondary"
              disabled={isLoading}
            >
              ביטול
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isLoading}
            >
              {isLoading ? 'שולח...' : 'צור טיקט'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewTicket;