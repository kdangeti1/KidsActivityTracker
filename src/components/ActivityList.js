import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { getActivities, deleteActivity, updateActivity } from '../services/sheetsService';
import './ActivityList.css';

const ActivityList = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    loadActivities();
  }, []);

  const loadActivities = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getActivities();
      setActivities(data);
    } catch (err) {
      let errorMessage = 'Failed to load activities. ';
      if (err.message && err.message.includes('not configured')) {
        errorMessage += 'Please set up your Google Apps Script Web App URL in the .env file. See QUICK_START.md for instructions.';
      } else {
        errorMessage += 'Please check your Google Sheets configuration and ensure the Web App is deployed correctly.';
      }
      setError(errorMessage);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (rowIndex) => {
    if (window.confirm('Are you sure you want to delete this activity?')) {
      try {
        await deleteActivity(rowIndex);
        await loadActivities();
      } catch (err) {
        setError('Failed to delete activity.');
        console.error(err);
      }
    }
  };

  const handleEdit = (activity, rowIndex) => {
    setEditingId(rowIndex);
    setEditForm({
      childName: activity.childName || '',
      activity: activity.activity || '',
      date: activity.date || format(new Date(), 'yyyy-MM-dd'),
      duration: activity.duration || '',
      notes: activity.notes || ''
    });
  };

  const handleSaveEdit = async (rowIndex) => {
    try {
      await updateActivity(rowIndex, editForm);
      setEditingId(null);
      setEditForm({});
      await loadActivities();
    } catch (err) {
      setError('Failed to update activity.');
      console.error(err);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading activities...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="activities-header">
        <h2>Tracked Activities</h2>
        <Link to="/add" className="btn-primary">
          + Add New Activity
        </Link>
      </div>

      {error && (
        <div className="error-message setup-error">
          <div className="error-content">
            <h3>⚠️ Setup Required</h3>
            <p>{error}</p>
            <div className="setup-steps">
              <p><strong>Quick Fix:</strong></p>
              <ol>
                <li>Create a <code>.env</code> file in the project root (or run <code>node create-env.js</code>)</li>
                <li>Deploy your Google Apps Script as a Web App (see QUICK_START.md)</li>
                <li>Add your Web App URL to the <code>.env</code> file as <code>REACT_APP_GOOGLE_SCRIPT_URL</code></li>
                <li>Restart the React app</li>
              </ol>
            </div>
            <div className="error-actions">
              <button onClick={loadActivities} className="btn-retry">Retry</button>
            </div>
          </div>
        </div>
      )}

      {!error && !loading && (
        <>
          {activities.length === 0 ? (
            <div className="empty-state">
              <p>No activities tracked yet.</p>
              <Link to="/add" className="btn-primary">Add Your First Activity</Link>
            </div>
          ) : (
            <div className="activities-grid">
              {activities.map((activity, index) => {
                const rowIndex = index + 2; // +2 because row 1 is header, and array is 0-indexed
                const isEditing = editingId === rowIndex;

                return (
                  <div key={index} className="activity-card">
                    {isEditing ? (
                      <div className="edit-form">
                        <input
                          type="text"
                          placeholder="Child Name"
                          value={editForm.childName}
                          onChange={(e) => setEditForm({ ...editForm, childName: e.target.value })}
                          className="form-input"
                        />
                        <input
                          type="text"
                          placeholder="Activity"
                          value={editForm.activity}
                          onChange={(e) => setEditForm({ ...editForm, activity: e.target.value })}
                          className="form-input"
                        />
                        <input
                          type="date"
                          value={editForm.date}
                          onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                          className="form-input"
                        />
                        <input
                          type="text"
                          placeholder="Duration (e.g., 30 mins)"
                          value={editForm.duration}
                          onChange={(e) => setEditForm({ ...editForm, duration: e.target.value })}
                          className="form-input"
                        />
                        <textarea
                          placeholder="Notes"
                          value={editForm.notes}
                          onChange={(e) => setEditForm({ ...editForm, notes: e.target.value })}
                          className="form-input"
                          rows="3"
                        />
                        <div className="edit-actions">
                          <button onClick={() => handleSaveEdit(rowIndex)} className="btn-save">
                            Save
                          </button>
                          <button onClick={handleCancelEdit} className="btn-cancel">
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="activity-header">
                          <h3>{activity.childName || 'Unknown Child'}</h3>
                          <div className="activity-actions">
                            <button
                              onClick={() => handleEdit(activity, rowIndex)}
                              className="btn-icon"
                              title="Edit"
                            >
                              ✏️
                            </button>
                            <button
                              onClick={() => handleDelete(rowIndex)}
                              className="btn-icon"
                              title="Delete"
                            >
                              🗑️
                            </button>
                          </div>
                        </div>
                        <div className="activity-body">
                          <p className="activity-name">{activity.activity || 'No activity'}</p>
                          <div className="activity-details">
                            <span className="detail-item">
                              📅 {activity.date ? format(new Date(activity.date), 'MMM dd, yyyy') : 'No date'}
                            </span>
                            {activity.duration && (
                              <span className="detail-item">⏱️ {activity.duration}</span>
                            )}
                          </div>
                          {activity.notes && (
                            <p className="activity-notes">{activity.notes}</p>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ActivityList;

