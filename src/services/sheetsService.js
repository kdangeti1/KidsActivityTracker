import axios from 'axios';

// Google Apps Script Web App URL - Replace with your deployed Apps Script URL
const GOOGLE_SCRIPT_URL = process.env.REACT_APP_GOOGLE_SCRIPT_URL || '';

/**
 * Google Sheets Service
 * This service communicates with a Google Apps Script Web App
 * that acts as a proxy to Google Sheets API to avoid CORS issues
 */

// Get all activities from Google Sheets
// Using URL parameters to avoid CORS preflight issues
export const getActivities = async () => {
  try {
    if (!GOOGLE_SCRIPT_URL) {
      throw new Error('Google Script URL is not configured. Please set REACT_APP_GOOGLE_SCRIPT_URL in .env file');
    }
    
    // Use GET with URL parameters to avoid CORS preflight
    // This is a simple request that doesn't trigger preflight
    const response = await axios.get(GOOGLE_SCRIPT_URL, {
      params: {
        action: 'read'
      },
      // Add timeout and error handling
      timeout: 10000,
    });
    
    // Handle response - could be array or wrapped in object
    const data = response.data;
    if (Array.isArray(data)) {
      return data;
    }
    // Sometimes Google Apps Script returns data wrapped
    if (data && Array.isArray(data.data)) {
      return data.data;
    }
    return [];
  } catch (error) {
    console.error('Error fetching activities:', error);
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Response status:', error.response.status);
    }
    // Try alternative method if GET fails
    return getActivitiesPost();
  }
};

// Fallback method using POST with form data (no preflight)
const getActivitiesPost = async () => {
  try {
    if (!GOOGLE_SCRIPT_URL) {
      throw new Error('Google Script URL is not configured');
    }
    
    const formData = new URLSearchParams();
    formData.append('action', 'read');
    
    const response = await axios.post(GOOGLE_SCRIPT_URL, formData.toString(), {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      timeout: 10000,
    });
    
    const data = response.data;
    if (Array.isArray(data)) {
      return data;
    }
    return [];
  } catch (error) {
    console.error('Error in fallback method:', error);
    throw error;
  }
};

// Add a new activity to Google Sheets
export const addActivity = async (activity) => {
  try {
    if (!GOOGLE_SCRIPT_URL) {
      throw new Error('Google Script URL is not configured. Please set REACT_APP_GOOGLE_SCRIPT_URL in .env file');
    }
    
    // Use form data to avoid CORS preflight
    const formData = new URLSearchParams();
    formData.append('action', 'create');
    formData.append('data', JSON.stringify(activity));
    
    const response = await axios.post(GOOGLE_SCRIPT_URL, formData.toString(), {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      timeout: 10000,
    });
    
    return response.data;
  } catch (error) {
    console.error('Error adding activity:', error);
    throw error;
  }
};

// Update an existing activity
export const updateActivity = async (rowIndex, activity) => {
  try {
    if (!GOOGLE_SCRIPT_URL) {
      throw new Error('Google Script URL is not configured. Please set REACT_APP_GOOGLE_SCRIPT_URL in .env file');
    }
    
    // Use form data to avoid CORS preflight
    const formData = new URLSearchParams();
    formData.append('action', 'update');
    formData.append('rowIndex', rowIndex.toString());
    formData.append('data', JSON.stringify(activity));
    
    const response = await axios.post(GOOGLE_SCRIPT_URL, formData.toString(), {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      timeout: 10000,
    });
    
    return response.data;
  } catch (error) {
    console.error('Error updating activity:', error);
    throw error;
  }
};

// Delete an activity
export const deleteActivity = async (rowIndex) => {
  try {
    if (!GOOGLE_SCRIPT_URL) {
      throw new Error('Google Script URL is not configured. Please set REACT_APP_GOOGLE_SCRIPT_URL in .env file');
    }
    
    // Use form data to avoid CORS preflight
    const formData = new URLSearchParams();
    formData.append('action', 'delete');
    formData.append('rowIndex', rowIndex.toString());
    
    const response = await axios.post(GOOGLE_SCRIPT_URL, formData.toString(), {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      timeout: 10000,
    });
    
    return response.data;
  } catch (error) {
    console.error('Error deleting activity:', error);
    throw error;
  }
};

