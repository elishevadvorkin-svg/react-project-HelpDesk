import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from './store/store';

// Pages
import Header from './components/layout/Header';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/dashboard/Dashboard';
import NotFound from './pages/NotFound';
import TicketList from './pages/tickets/TicketList';
import NewTicket from './pages/tickets/NewTicket';
import TicketDetail from './pages/tickets/TicketDetail';
import ManageStatuses from './pages/admin/ManageStatuses';
import ManagePriorities from './pages/admin/ManagePriorities';
// Components
import ProtectedRoute from './utils/ProtectedRoute';

function App() {
  const { token } = useSelector((state: RootState) => state.auth);

  return (
    <BrowserRouter>
    {token && <Header />}
      <Routes>
        {/* Public routes */}
        <Route 
          path="/login" 
          element={token ? <Navigate to="/dashboard" replace /> : <Login />} 
        />
        <Route 
          path="/register" 
          element={token ? <Navigate to="/dashboard" replace /> : <Register />} 
        />

        {/* Protected routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tickets"
          element={
            <ProtectedRoute>
              <TicketList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tickets/new"
          element={
            <ProtectedRoute allowedRoles={['customer']}>
              <NewTicket />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tickets/:id"
          element={
            <ProtectedRoute>
              <TicketDetail />
            </ProtectedRoute>
          }
        />
        
        {/* Admin Routes */}
        <Route
          path="/admin/statuses"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <ManageStatuses />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/priorities"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <ManagePriorities />
            </ProtectedRoute>
          }
        />

        {/* Default route */}
        <Route 
          path="/" 
          element={<Navigate to={token ? "/dashboard" : "/login"} replace />} 
        />

        {/* 404 - Not Found */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;