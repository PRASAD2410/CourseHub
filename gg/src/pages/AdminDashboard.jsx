import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import '../styles/admin.css';

export const AdminDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    imageUrl: '',
  });
  const { adminEmail, logoutAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!adminEmail) {
      navigate('/admin-signin');
      return;
    }
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getAdminCourses();
      setCourses(response.data.courses || []);
    } catch (err) {
      setError('Failed to load courses');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData({ title: '', description: '', price: '', imageUrl: '' });
    setEditingId(null);
    setShowCreateForm(false);
  };

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    try {
      console.log('Creating course with data:', formData);
      if (editingId) {
        await adminAPI.updateCourse(
          editingId,
          formData.title,
          formData.description,
          parseFloat(formData.price),
          formData.imageUrl
        );
      } else {
        const response = await adminAPI.createCourse(
          formData.title,
          formData.description,
          parseFloat(formData.price),
          formData.imageUrl
        );
        console.log('Course created response:', response);
      }
      await fetchCourses();
      resetForm();
    } catch (err) {
      console.error('Error creating course:', err);
      setError(err.response?.data?.message || err.message || 'Failed to save course');
    }
  };

  const handleEdit = (course) => {
    setFormData({
      title: course.title,
      description: course.description,
      price: course.price.toString(),
      imageUrl: course.imageUrl || '',
    });
    setEditingId(course._id);
    setShowCreateForm(true);
  };

  const handleLogout = () => {
    logoutAdmin();
    navigate('/');
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <div className="admin-actions">
          <span>{adminEmail}</span>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="admin-content">
        <section className="create-section">
          <button 
            className="create-btn"
            onClick={() => {
              if (showCreateForm) {
                resetForm();
              } else {
                setShowCreateForm(true);
              }
            }}
          >
            {showCreateForm ? 'Cancel' : '+ Create New Course'}
          </button>

          {showCreateForm && (
            <form className="course-form" onSubmit={handleCreateCourse}>
              <h3>{editingId ? 'Edit Course' : 'Create New Course'}</h3>
              {error && <div className="error-message">{error}</div>}
              <input
                type="text"
                name="title"
                placeholder="Course Title"
                value={formData.title}
                onChange={handleInputChange}
                required
              />
              <textarea
                name="description"
                placeholder="Course Description"
                value={formData.description}
                onChange={handleInputChange}
                required
              />
              <input
                type="number"
                name="price"
                placeholder="Price"
                value={formData.price}
                onChange={handleInputChange}
                step="0.01"
                required
              />
              <input
                type="url"
                name="imageUrl"
                placeholder="Image URL"
                value={formData.imageUrl}
                onChange={handleInputChange}
              />
              <button type="submit">
                {editingId ? 'Update Course' : 'Create Course'}
              </button>
            </form>
          )}
        </section>

        <section className="courses-section">
          <h2>Your Courses</h2>
          {courses.length === 0 ? (
            <p className="empty-message">No courses created yet</p>
          ) : (
            <div className="courses-table">
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Description</th>
                    <th>Price</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map(course => (
                    <tr key={course._id}>
                      <td>{course.title}</td>
                      <td>{course.description.substring(0, 50)}...</td>
                      <td>${course.price}</td>
                      <td>
                        <button 
                          className="edit-btn"
                          onClick={() => handleEdit(course)}
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
