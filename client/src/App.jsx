import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import { ToastContainer } from './components/Toast';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';

// Intercepts and redirects unauthenticated users to Login
const ProtectedRoute = ({ children }) => {
  const { token, loading } = useAuth();
  
  if (loading) {
    return <FullScreenSpinner />;
  }
  
  return token ? children : <Navigate to="/login" replace />;
};

// Intercepts and redirects authenticated users to Dashboard
const PublicRoute = ({ children }) => {
  const { token, loading } = useAuth();
  
  if (loading) {
    return <FullScreenSpinner />;
  }
  
  return token ? <Navigate to="/dashboard" replace /> : children;
};

// Sleek loading screen for auth checks on app load
const FullScreenSpinner = () => (
  <div className="flex-1 flex flex-col items-center justify-center min-h-[60vh] gap-4">
    <div className="relative flex items-center justify-center">
      <div className="w-12 h-12 rounded-full border-4 border-brand-500/10 dark:border-brand-500/5 animate-ping absolute" />
      <div className="w-10 h-10 rounded-full border-4 border-t-brand-600 border-r-transparent border-b-transparent border-l-transparent animate-spin" />
    </div>
    <span className="text-xs font-bold text-slate-400 dark:text-slate-500 tracking-widest uppercase animate-pulse">
      Securing Session...
    </span>
  </div>
);

// Inner app wrapper to consume context safely
const AppContent = () => {
  const { toasts, removeToast } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Dynamic Header */}
      <Navbar />

      {/* Dynamic Toasts portal overlay */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      {/* Main Pages viewport content */}
      <main className="flex-1 flex flex-col">
        <Routes>
          {/* Public routing channels */}
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <PublicRoute>
                <Signup />
              </PublicRoute>
            }
          />

          {/* Secure route tunnels */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Root directory fallback redirects */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>

      {/* Footer copyright metrics info */}
      <footer className="py-6 border-t border-slate-200/50 dark:border-slate-800/40 text-center text-xs font-semibold text-slate-400 dark:text-slate-650 mt-12 bg-white/30 dark:bg-slate-950/20">
        <p>© 2026 VaultGuard Portal • BCA Graduation Web Dev Portfolio Project</p>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}
