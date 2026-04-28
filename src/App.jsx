import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';

import LandingPage    from './pages/LandingPage';
import HomeDashboard  from './pages/HomeDashboard';
import LobbyPage      from './pages/LobbyPage';
import GamePage       from './pages/GamePage';
import ModeratorPage  from './pages/ModeratorPage';
import RulesPage      from './pages/RulesPage';
import LoadingSpinner from './components/ui/LoadingSpinner';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-noir-900 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return user ? children : <Navigate to="/" state={{ from: location.pathname }} replace />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/"      element={<LandingPage />} />
      <Route path="/rules" element={<RulesPage />} />
      <Route path="/home"  element={<ProtectedRoute><HomeDashboard /></ProtectedRoute>} />
      <Route path="/room/:roomId"            element={<ProtectedRoute><LobbyPage /></ProtectedRoute>} />
      <Route path="/room/:roomId/game"       element={<ProtectedRoute><GamePage /></ProtectedRoute>} />
      <Route path="/room/:roomId/moderator"  element={<ProtectedRoute><ModeratorPage /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: '#1A1A26',
              color: '#E8E8F0',
              border: '1px solid #2E2E44',
              borderRadius: '12px',
            },
            success: { iconTheme: { primary: '#4CAF50', secondary: '#fff' } },
            error:   { iconTheme: { primary: '#DC143C', secondary: '#fff' } },
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
