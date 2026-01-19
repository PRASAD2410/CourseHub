import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../styles/navbar.css';

export const Navbar = () => {
  const { isUserLoggedIn, isAdminLoggedIn, userEmail, adminEmail, logoutUser, logoutAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    if (isUserLoggedIn) {
      logoutUser();
    } else if (isAdminLoggedIn) {
      logoutAdmin();
    }
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          CourseHub
        </Link>
        
        <div className="nav-menu">
          <Link to="/courses" className="nav-link">
            Courses
          </Link>

          {isUserLoggedIn && (
            <>
              <Link to="/dashboard" className="nav-link">
                Dashboard
              </Link>
              <span className="user-info">Hi, {userEmail}</span>
              <button className="nav-link logout-link" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}

          {isAdminLoggedIn && (
            <>
              <Link to="/admin-dashboard" className="nav-link">
                Admin Panel
              </Link>
              <span className="user-info">Admin: {adminEmail}</span>
              <button className="nav-link logout-link" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}

          {!isUserLoggedIn && !isAdminLoggedIn && (
            <>
              <Link to="/user-signin" className="nav-link">
                User Sign In
              </Link>
              <Link to="/admin-signin" className="nav-link">
                Admin Sign In
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};
