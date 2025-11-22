import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import { UserRole } from './types';

const ProtectedRoute = ({ children, role }: React.PropsWithChildren<{ role?: UserRole }>) => {
  const { currentUser } = useApp();

  if (!currentUser) {
    return <Navigate to="/" replace />;
  }

  if (role && currentUser.role !== role) {
    // Redirect if role doesn't match (e.g. user trying to access admin)
    return <Navigate to={currentUser.role === UserRole.ADMIN ? "/admin" : "/dashboard"} replace />;
  }

  return <>{children}</>;
};

const AppRoutes = () => {
  const { currentUser } = useApp();
  
  return (
    <Layout>
      <Routes>
        <Route path="/" element={
          currentUser 
            ? <Navigate to={currentUser.role === UserRole.ADMIN ? "/admin" : "/dashboard"} replace /> 
            : <Login />
        } />
        <Route 
          path="/dashboard/*" 
          element={
            <ProtectedRoute role={UserRole.USER}>
              <UserDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/*" 
          element={
            <ProtectedRoute role={UserRole.ADMIN}>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </Layout>
  );
};

const App = () => {
  return (
    <AppProvider>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </AppProvider>
  );
};

export default App;