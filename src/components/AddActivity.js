import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addActivity } from '../services/sheetsService';
import { format } from 'date-fns';
import './AddActivity.css';

const AddActivity = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    childName: '',
    activity: '',
    date: format(new Date(), 'yyyy-MM-dd'),
    duration: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.childName.trim() || !formData.activity.trim()) {
      setError('Please fill in at least Child Name and Activity fields.');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await addActivity(formData);
      navigate('/');
    } catch (err) {
      setError('Failed to add activity. Please check your Google Sheets configuration.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="form-header">
        <h2>Add New Activity</h2>
        <button onClick={() => navigate('/')} className="btn-back">
          ← Back to Activities
        </button>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="activity-form">
        <div className="form-group">
          <label htmlFor="childName">Child Name *</label>
          <input
            type="text"
            id="childName"
            name="childName"
            value={formData.childName}
            onChange={handleChange}
            className="form-input"
            placeholder="Enter child's name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="activity">Activity *</label>
          <input
            type="text"
            id="activity"
            name="activity"
            value={formData.activity}
            onChange={handleChange}
            className="form-input"
            placeholder="e.g., Playing soccer, Reading book, Art class"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="date">Date *</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="duration">Duration</label>
            <input
              type="text"
              id="duration"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              className="form-input"
              placeholder="e.g., 30 mins, 1 hour"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="notes">Notes</label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            className="form-input"
            rows="4"
            placeholder="Additional notes about the activity..."
          />
        </div>

        <div className="form-actions">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="btn-secondary"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn-submit"
            disabled={loading}
          >
            {loading ? 'Adding...' : 'Add Activity'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddActivity;

