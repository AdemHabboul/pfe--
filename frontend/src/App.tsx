import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import ProfileManagement from './components/Profile/ProfileManagement';
import UserManagement from './components/UserManagement';
import ParcoursManagement from './components/ParcoursManagement';
import AssignmentManagement from './components/AssignmentManagement';
import EmailVerification from './components/EmailVerification';
import ForgotPassword from './components/ForgotPassword';
import NotificationsPage from './components/NotificationsPage';
import ReportManagement from './components/ReportManagement';
import CollaboratorTeamPage from './components/CollaboratorTeamPage';
import ProtectedRoute from './components/ProtectedRoute';

function AppRoutes() {
  const { isAuthenticated, user, loading } = useAuth();

  // Déterminer la page de redirection selon le rôle
  const getDefaultRoute = () => {
    if (!isAuthenticated) return '/login';
    if (user?.role === 'COLLABORATEUR') return '/assignments';
    return '/dashboard';
  };

  // Show loading while auth is being checked
  if (loading) {
    return (
      <div className="app-auth-loading" role="status" aria-live="polite">
        <div className="app-auth-loading__panel">
          <div className="app-auth-loading__spinner" aria-hidden />
          <p className="app-auth-loading__text">Loading…</p>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      <Route 
        path="/login" 
        element={!isAuthenticated ? <Login /> : <Navigate to={getDefaultRoute()} />} 
      />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            {isAuthenticated && user?.role !== 'COLLABORATEUR' ? <Dashboard /> : <Navigate to={getDefaultRoute()} />}
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/profile" 
        element={isAuthenticated ? <ProfileManagement /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/users" 
        element={
          <ProtectedRoute>
            {isAuthenticated && user?.role === 'ADMINISTRATEUR' ? <UserManagement /> : <Navigate to={getDefaultRoute()} />}
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/parcours" 
        element={
          <ProtectedRoute>
            {isAuthenticated ? <ParcoursManagement /> : <Navigate to="/login" />}
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/assignments" 
        element={
          <ProtectedRoute>
            {isAuthenticated ? <AssignmentManagement /> : <Navigate to="/login" />}
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/analytics" 
        element={
          <ProtectedRoute>
            {isAuthenticated && user?.role !== 'COLLABORATEUR' ? <AnalyticsDashboard /> : <Navigate to={getDefaultRoute()} />}
          </ProtectedRoute>
        } 
      />
            <Route 
        path="/verify-email" 
        element={
          <ProtectedRoute>
            <EmailVerification />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/notifications" 
        element={
          <ProtectedRoute>
            {isAuthenticated ? <NotificationsPage /> : <Navigate to="/login" />}
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/reports" 
        element={
          <ProtectedRoute>
            {isAuthenticated && (user?.role === 'ADMINISTRATEUR' || user?.role === 'MANAGER') ? <ReportManagement /> : <Navigate to={getDefaultRoute()} />}
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/team" 
        element={
          isAuthenticated && (user?.role === 'COLLABORATEUR' || user?.role === 'MANAGER')
            ? <CollaboratorTeamPage />
            : <Navigate to={isAuthenticated ? getDefaultRoute() : '/login'} />
        } 
      />
      <Route 
        path="/verify-email" 
        element={<EmailVerification />} 
      />
      <Route 
        path="/reset-password" 
        element={<EmailVerification />} 
      />
      <Route 
        path="/forgot-password" 
        element={<ForgotPassword />} 
      />
      <Route path="/" element={<Navigate to={getDefaultRoute()} />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="App">
          <AppRoutes />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
