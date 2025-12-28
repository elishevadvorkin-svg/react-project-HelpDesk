import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { ticketService } from '../../services/ticketService';
import './TicketDetail.css';

interface Ticket {
  id: number;
  subject: string;
  description: string;
  status_id: number;
  priority_id: number;
  status_name: string;
  priority_name: string;
  created_by_name: string;
  created_by_email: string;
  assigned_to_name?: string;
  assigned_to?: number;
  created_at: string;
  updated_at: string;
}

interface Comment {
  id: number;
  ticket_id: number;
  author_id: number;
  content: string;
  author_name: string;
  author_email: string;
  author_role: string;
  created_at: string;
}

interface Status {
  id: number;
  name: string;
}

interface Priority {
  id: number;
  name: string;
}

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  created_at: string;
}

const TicketDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);

  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [statuses, setStatuses] = useState<Status[]>([]);
  const [priorities, setPriorities] = useState<Priority[]>([]);
  const [agents, setAgents] = useState<User[]>([]);

  const [newComment, setNewComment] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('');
  const [selectedAgent, setSelectedAgent] = useState('');

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Load ticket data
  useEffect(() => {
    const loadTicketData = async () => {
      if (!id) return;

      try {
        setIsLoading(true);
        const [ticketData, commentsData, statusesData, prioritiesData] = await Promise.all([
          ticketService.getTicketById(Number(id)),
          ticketService.getComments(Number(id)),
          ticketService.getStatuses(),
          ticketService.getPriorities(),
        ]);

        setTicket(ticketData);
        setComments(commentsData);
        setStatuses(statusesData);
        setPriorities(prioritiesData);

        setSelectedStatus(ticketData.status_name);
        setSelectedPriority(ticketData.priority_name);
        setSelectedAgent(ticketData.assigned_to?.toString() || '');

        // Load agents if admin
        if (user?.role === 'admin') {
          const usersData = await ticketService.getUsers();
          const agentsList = usersData.filter((u: User) => u.role === 'agent');
          setAgents(agentsList);
        }

        setIsLoading(false);
      } catch (err: any) {
        setError(err.response?.data?.message || 'שגיאה בטעינת הטיקט');
        setIsLoading(false);
      }
    };

    loadTicketData();
  }, [id, user]);

  // Add comment
  const handleAddComment = async () => {
    if (!newComment.trim() || !id) return;

    try {
      await ticketService.addComment(Number(id), newComment);
      setNewComment('');
      setSuccessMessage('התגובה נוספה בהצלחה');

      // Reload comments
      const commentsData = await ticketService.getComments(Number(id));
      setComments(commentsData);

      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'שגיאה בהוספת תגובה');
    }
  };

  // Update ticket
  const handleUpdateTicket = async () => {
    if (!id || !ticket) return;

    try {
      const updates: any = {};

      if (selectedStatus !== ticket.status_name) {
        const status = statuses.find(s => s.name === selectedStatus);
        if (status) updates.status_id = status.id;
      }

      if (selectedPriority !== ticket.priority_name) {
        const priority = priorities.find(p => p.name === selectedPriority);
        if (priority) updates.priority_id = priority.id;
      }

      // Check if agent assignment changed
      if (user?.role === 'admin') {
        const currentAgent = ticket.assigned_to?.toString() || '';
        if (selectedAgent !== currentAgent) {
          updates.assigned_to = selectedAgent ? Number(selectedAgent) : null;
        }
      }

      if (Object.keys(updates).length > 0) {
        await ticketService.updateTicket(Number(id), updates);
        setSuccessMessage('הטיקט עודכן בהצלחה');

        // Reload ticket
        const ticketData = await ticketService.getTicketById(Number(id));
        setTicket(ticketData);

        setTimeout(() => setSuccessMessage(''), 3000);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'שגיאה בעדכון הטיקט');
    }
  };

  if (isLoading) {
    return <div className="ticket-detail-container"><div className="loading">טוען...</div></div>;
  }

  if (error && !ticket) {
    return (
      <div className="ticket-detail-container">
        <div className="error-message">{error}</div>
        <button onClick={() => navigate('/tickets')} className="btn-secondary">חזרה לטיקטים</button>
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className="ticket-detail-container">
        <div className="error-message">הטיקט לא נמצא</div>
        <button onClick={() => navigate('/tickets')} className="btn-secondary">חזרה לטיקטים</button>
      </div>
    );
  }

  const canEdit = user?.role === 'agent' || user?.role === 'admin';

  return (
    <div className="ticket-detail-container">
      <div className="ticket-detail-header">
        <button onClick={() => navigate('/tickets')} className="btn-back">← חזרה</button>
        <h1>טיקט #{ticket.id}</h1>
      </div>

      {successMessage && <div className="success-message">{successMessage}</div>}
      {error && <div className="error-message">{error}</div>}

      <div className="ticket-info-card">
        <div className="ticket-info-header">
          <h2>{ticket.subject}</h2>
          <div className="ticket-badges">
            <span className={`badge badge-status badge-${ticket.status_name.toLowerCase()}`}>
              {ticket.status_name}
            </span>
            <span className={`badge badge-priority badge-${ticket.priority_name.toLowerCase()}`}>
              {ticket.priority_name}
            </span>
          </div>
        </div>

        <p className="ticket-description">{ticket.description}</p>

        <div className="ticket-meta">
          <div className="meta-item">
            <strong>לקוח:</strong> {ticket.created_by_name} ({ticket.created_by_email})
          </div>
          {ticket.assigned_to_name && (
            <div className="meta-item">
              <strong>סוכן:</strong> {ticket.assigned_to_name}
            </div>
          )}
          <div className="meta-item">
            <strong>נוצר:</strong> {new Date(ticket.created_at).toLocaleString('he-IL')}
          </div>
        </div>
      </div>

      {/* Update Section - Agent/Admin only */}
      {canEdit && (
        <div className="ticket-update-card">
          <h3>עדכון טיקט</h3>
          <div className="update-form">
            <div className="form-group">
              <label>סטטוס:</label>
              <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)}>
                {statuses.map(status => (
                  <option key={status.id} value={status.name}>{status.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>עדיפות:</label>
              <select value={selectedPriority} onChange={(e) => setSelectedPriority(e.target.value)}>
                {priorities.map(priority => (
                  <option key={priority.id} value={priority.name}>{priority.name}</option>
                ))}
              </select>
            </div>

            {user?.role === 'admin' && (
              <div className="form-group">
                <label>הקצה לסוכן:</label>
                <select value={selectedAgent} onChange={(e) => setSelectedAgent(e.target.value)}>
                  <option value="">לא משוייך</option>
                  {agents.map(agent => (
                    <option key={agent.id} value={agent.id}>{agent.name}</option>
                  ))}
                </select>
              </div>
            )}

            <button onClick={handleUpdateTicket} className="btn-primary">
              עדכן טיקט
            </button>
          </div>
        </div>
      )}

      {/* Comments Section */}
      <div className="comments-section">
        <h3>תגובות ({comments.length})</h3>

        <div className="comments-list">
          {comments.length === 0 ? (
            <p className="no-comments">אין תגובות עדיין</p>
          ) : (
            comments.map(comment => (
              <div key={comment.id} className="comment-card">
                <div className="comment-header">
                  <strong>{comment.author_name}</strong>
                  <span className={`role-badge role-${comment.author_role}`}>
                    {comment.author_role}
                  </span>
                  <span className="comment-date">
                    {new Date(comment.created_at).toLocaleString('he-IL')}
                  </span>
                </div>
                <p className="comment-content">{comment.content}</p>
              </div>
            ))
          )}
        </div>

        {/* Add Comment - Only for Customer and Agent */}
        {user?.role !== 'admin' && (
          <div className="add-comment-section">
            <h4>הוסף תגובה</h4>
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="כתוב תגובה..."
            />
            <button 
              onClick={handleAddComment} 
              className="btn-primary"
              disabled={!newComment.trim()}
            >
              שלח תגובה
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TicketDetail;
