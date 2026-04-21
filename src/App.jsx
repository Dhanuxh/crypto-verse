import { BrowserRouter as Router, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import AuthProvider from './context/AuthContext';
import useAuth from './context/useAuth';
import Login from './pages/Login';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import CoinDetail from './pages/CoinDetail';

// Protects routes — redirects to /login if not authenticated
function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <div className="loading">Loading...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

function Navbar() {
  const { logout, user } = useAuth();
  return (
    <nav className="navbar">
      <div className="nav-links">
        <NavLink to="/" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink>
        <NavLink to="/about" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>About</NavLink>
        <NavLink to="/services" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Services</NavLink>
        <NavLink to="/faq" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>FAQ</NavLink>
        <NavLink to="/contact" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Contact</NavLink>
      </div>
      {user && (
        <div className="nav-user">
          <span className="nav-user-email">{user.email}</span>
          <button className="nav-logout-btn" onClick={logout} id="logout-btn">Logout</button>
        </div>
      )}
    </nav>
  );
}

function AppRoutes() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <Routes>
      {/* Login is public */}
      <Route path="/login" element={isAuthenticated ? <Navigate to="/" replace /> : <Login />} />

      {/* Everything else is protected */}
      <Route path="/" element={<ProtectedRoute><div className="app-wrapper"><Navbar /><Home /></div></ProtectedRoute>} />
      <Route path="/coin/:coinId" element={<ProtectedRoute><div className="app-wrapper"><Navbar /><CoinDetail /></div></ProtectedRoute>} />
      <Route path="/about" element={<ProtectedRoute><div className="app-wrapper"><Navbar /><About /></div></ProtectedRoute>} />
      <Route path="/services" element={<ProtectedRoute><div className="app-wrapper"><Navbar /><Services /></div></ProtectedRoute>} />
      <Route path="/faq" element={<ProtectedRoute><div className="app-wrapper"><Navbar /><FAQ /></div></ProtectedRoute>} />
      <Route path="/contact" element={<ProtectedRoute><div className="app-wrapper"><Navbar /><Contact /></div></ProtectedRoute>} />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}
