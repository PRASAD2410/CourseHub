import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { courseAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import '../styles/courses.css';

export const PurchaseCourse = () => {
  const { courseId } = useParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const { userEmail } = useAuth();

  const handleConfirmPurchase = async () => {
    setLoading(true);
    setError('');

    try {
      await courseAPI.purchaseCourse(courseId);
      setSuccess(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Purchase failed');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="purchase-container">
        <div className="success-message">
          <h2>Purchase Successful!</h2>
          <p>You have successfully purchased this course.</p>
          <p>Redirecting to your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="purchase-container">
      <div className="purchase-card">
        <h2>Confirm Purchase</h2>
        {error && <div className="error-message">{error}</div>}
        <p>You are about to purchase course with ID: <strong>{courseId}</strong></p>
        <p>Account: <strong>{userEmail}</strong></p>
        <div className="purchase-actions">
          <button 
            className="confirm-btn"
            onClick={handleConfirmPurchase}
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Confirm Purchase'}
          </button>
          <button 
            className="cancel-btn"
            onClick={() => navigate('/')}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
