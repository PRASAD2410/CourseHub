import React, { useState, useEffect } from 'react';
import { courseAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/courses.css';

export const CoursesList = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { isUserLoggedIn } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      console.log('Fetching courses...');
      const response = await courseAPI.getAllCourses();
      console.log('Full Courses response:', response);
      console.log('Response data:', response.data);
      console.log('Courses array:', response.data.courses);
      console.log('Courses length:', response.data.courses?.length);
      setCourses(response.data.courses || []);
    } catch (err) {
      console.error('Error loading courses:', err);
      console.error('Error response:', err.response);
      setError(err.response?.data?.message || 'Failed to load courses');
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = (courseId) => {
    if (!isUserLoggedIn) {
      navigate('/user-signin');
      return;
    }
    // Navigate to purchase confirmation
    navigate(`/purchase-course/${courseId}`);
  };

  if (loading) return <div className="loading">Loading courses...</div>;
  if (error && courses.length === 0) return <div className="error">{error}</div>;

  return (
    <div className="courses-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Available Courses</h1>
        <button 
          style={{ padding: '0.5rem 1rem', backgroundColor: '#6366f1', color: 'white', borderRadius: '4px', cursor: 'pointer' }}
          onClick={fetchCourses}
        >
          Refresh
        </button>
      </div>
      {error && <div style={{ color: 'red', padding: '1rem', backgroundColor: '#fee', borderRadius: '4px', marginBottom: '1rem' }}>{error}</div>}
      {courses.length === 0 ? (
        <p className="no-courses">No courses available yet</p>
      ) : (
        <div className="courses-grid">
          {courses.map(course => (
            <div key={course._id} className="course-card">
              {course.imageUrl && (
                <img src={course.imageUrl} alt={course.title} className="course-image" />
              )}
              <div className="course-content">
                <h3>{course.title}</h3>
                <p className="course-description">{course.description}</p>
                <div className="course-footer">
                  <span className="course-price">${course.price}</span>
                  <button 
                    className="purchase-btn"
                    onClick={() => handlePurchase(course._id)}
                  >
                    {isUserLoggedIn ? 'Purchase' : 'Sign In to Purchase'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
