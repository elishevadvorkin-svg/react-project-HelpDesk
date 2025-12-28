import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchTickets } from '../../store/slices/ticketSlice';
import type { AppDispatch, RootState } from '../../store/store';
import './TicketList.css';

const TicketList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { tickets, isLoading, error } = useSelector((state: RootState) => state.tickets);
  const { user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    dispatch(fetchTickets());
  }, [dispatch]);

  const getStatusClass = (statusName: string) => {
    switch (statusName.toLowerCase()) {
      case 'open':
      case 'פתוח':
        return 'status-open';
      case 'in progress':
      case 'בטיפול':
        return 'status-in-progress';
      case 'closed':
      case 'סגור':
        return 'status-closed';
      default:
        return '';
    }
  };

  const getPriorityClass = (priorityName: string) => {
    switch (priorityName.toLowerCase()) {
      case 'high':
      case 'גבוה':
        return 'priority-high';
      case 'medium':
      case 'בינוני':
        return 'priority-medium';
      case 'low':
      case 'נמוך':
        return 'priority-low';
      default:
        return '';
    }
  };

  if (isLoading) {
    return (
      <div className="tickets-container">
        <div className="loading">טוען טיקטים...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="tickets-container">
        <div className="error">שגיאה: {error}</div>
      </div>
    );
  }

  return (
    <div className="tickets-container">
      <div className="tickets-header">
        <h1>הטיקטים שלי</h1>
        {user?.role === 'customer' && (
          <Link to="/tickets/new" className="btn btn-primary">
            פתח טיקט חדש
          </Link>
        )}
      </div>

      {tickets.length === 0 ? (
        <div className="empty-state">
          <p>אין טיקטים להצגה</p>
          {user?.role === 'customer' && (
            <Link to="/tickets/new" className="btn btn-primary">
              צור טיקט ראשון
            </Link>
          )}
        </div>
      ) : (
        <div className="tickets-grid">
          {tickets.map((ticket) => (
            <Link
              key={ticket.id}
              to={`/tickets/${ticket.id}`}
              className="ticket-card"
            >
              <div className="ticket-header">
                <h3>{ticket.subject}</h3>
                <span className={`status-badge ${getStatusClass(ticket.status_name)}`}>
                  {ticket.status_name}
                </span>
              </div>

              <p className="ticket-description">{ticket.description}</p>

              <div className="ticket-meta">
                <div className="meta-item">
                  <span className="meta-label">דחיפות:</span>
                  <span className={`priority-badge ${getPriorityClass(ticket.priority_name)}`}>
                    {ticket.priority_name}
                  </span>
                </div>

                <div className="meta-item">
                  <span className="meta-label">נוצר על ידי:</span>
                  <span>{ticket.creator_name}</span>
                </div>

                {ticket.assignee_name && (
                  <div className="meta-item">
                    <span className="meta-label">מטופל על ידי:</span>
                    <span>{ticket.assignee_name}</span>
                  </div>
                )}

                <div className="meta-item">
                  <span className="meta-label">תאריך:</span>
                  <span>{new Date(ticket.created_at).toLocaleDateString('he-IL')}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default TicketList;