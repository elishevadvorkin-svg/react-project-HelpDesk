import api from './api';

// Types
interface CreateTicketData {
  subject: string;
  description: string;
  priority_id?: number;
  assigned_to?: number;
  status_id?: number;
}

interface UpdateTicketData {
  status_id?: number;
  priority_id?: number;
  assigned_to?: number;
}

// Ticket Service
export const ticketService = {
  // Get all tickets
  getAllTickets: async () => {
    const response = await api.get('/tickets');
    return response.data;
  },

  // Get specific ticket by ID
  getTicketById: async (id: number) => {
    const response = await api.get(`/tickets/${id}`);
    return response.data;
  },

  // Create new ticket
  createTicket: async (data: CreateTicketData) => {
    const response = await api.post('/tickets', data);
    return response.data;
  },

  // Update ticket
  updateTicket: async (id: number, data: UpdateTicketData) => {
    const response = await api.patch(`/tickets/${id}`, data);
    return response.data;
  },

  // Delete ticket
  deleteTicket: async (id: number) => {
    const response = await api.delete(`/tickets/${id}`);
    return response.data;
  },

  // Get comments for a ticket
  getComments: async (ticketId: number) => {
    const response = await api.get(`/tickets/${ticketId}/comments`);
    return response.data;
  },

  // Add comment to ticket
  addComment: async (ticketId: number, content: string) => {
    const response = await api.post(`/tickets/${ticketId}/comments`, { content });
    return response.data;
  },

  // Get all statuses
  getStatuses: async () => {
    const response = await api.get('/statuses');
    return response.data;
  },

  // Create new status (admin only)
  createStatus: async (name: string) => {
    const response = await api.post('/statuses', { name });
    return response.data;
  },

  // Get all priorities
  getPriorities: async () => {
    const response = await api.get('/priorities');
    return response.data;
  },

  // Create new priority (admin only)
  createPriority: async (name: string) => {
    const response = await api.post('/priorities', { name });
    return response.data;
  },

  // Get all users (admin only)
  getUsers: async () => {
    const response = await api.get('/users');
    return response.data;
  },
};