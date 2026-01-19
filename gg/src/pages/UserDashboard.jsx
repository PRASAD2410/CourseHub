import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { userAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import '../styles/dashboard.css';

export const UserDashboard = () => {
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { userEmail, logoutUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!userEmail) {
      navigate('/user-signin');
      return;
    }
    fetchPurchases();
  }, []);

  const fetchPurchases = async () => {
    try {
      setLoading(true);
      const response = await userAPI.getPurchases();
      setPurchases(response.data.purchases || []);
    } catch (err) {
      setError('Failed to load your purchases');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome, {userEmail}</h1>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>

      <div className="dashboard-content">
        <section className="purchases-section">
          <h2>Your Purchases</h2>
          {error && <div className="error-message">{error}</div>}
          {purchases.length === 0 ? (
            <p className="empty-message">
              You haven't purchased any courses yet. 
              <a href="/">Browse courses</a>
            </p>
          ) : (
            <div className="purchases-list">
              {purchases.map(purchase => (
                <div key={purchase._id} className="purchase-item">
                  <div className="purchase-info">
                    <h3>Course ID: {purchase.courseId}</h3>
                    <p>Purchased on: {new Date(purchase.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="actions-section">
          <h2>Actions</h2>
          <button className="action-btn" onClick={() => navigate('/')}>
            Browse More Courses
          </button>
        </section>
      </div>
    </div>
  );
};
