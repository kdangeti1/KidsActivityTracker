/**
 * Google Apps Script for Kids Activity Tracker
 * This script acts as a backend proxy to Google Sheets API
 * 
 * Setup Instructions:
 * 1. Create a new Google Sheet
 * 2. Go to Extensions > Apps Script
 * 3. Paste this code
 * 4. Update the SPREADSHEET_ID in the script
 * 5. Deploy as a Web App with "Execute as: Me" and "Who has access: Anyone"
 * 6. Copy the Web App URL and use it in your React app's .env file
 */

// Replace with your Google Sheet ID (found in the sheet URL)
// Extract just the ID from the URL: https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit
const SPREADSHEET_ID = '1OUALbbWw78NxEQwx3fxv0VBkeNipzx52aRN-XfHn6aU';
const SHEET_NAME = 'Activities';


/**
 * Handle GET requests (read activities)
 */
function doGet(e) {
  return handleRequest(e);
}

/**
 * Handle POST requests (create, update, delete)
 */
function doPost(e) {
  return handleRequest(e);
}

/**
 * Handle all requests with CORS support
 */
function handleRequest(e) {
  try {
    let action, data, rowIndex;
    
    // Handle GET request (URL parameters)
    if (e.parameter && e.parameter.action) {
      action = e.parameter.action;
      // For GET requests, action is in parameters
      if (action === 'read') {
        const result = readActivities();
        return ContentService.createTextOutput(JSON.stringify(result))
          .setMimeType(ContentService.MimeType.JSON);
      }
    }
    
    // Handle POST request (form data or JSON)
    if (e.postData) {
      const contentType = e.postData.type || '';
      
      // Handle form-urlencoded data (no CORS preflight)
      if (contentType.indexOf('application/x-www-form-urlencoded') !== -1) {
        const params = e.parameter || {};
        action = params.action;
        rowIndex = params.rowIndex ? parseInt(params.rowIndex) : undefined;
        
        if (params.data) {
          try {
            data = JSON.parse(params.data);
          } catch (parseError) {
            data = params.data;
          }
        }
      }
      // Handle JSON data
      else if (e.postData.contents) {
        try {
          const postData = JSON.parse(e.postData.contents);
          action = postData.action;
          data = postData.data;
          rowIndex = postData.rowIndex;
        } catch (parseError) {
          // Try to get from parameters if JSON parse fails
          const params = e.parameter || {};
          action = params.action;
          rowIndex = params.rowIndex ? parseInt(params.rowIndex) : undefined;
          if (params.data) {
            try {
              data = JSON.parse(params.data);
            } catch (e) {
              data = params.data;
            }
          }
        }
      }
    }
    
    let result;
    
    if (action === 'read') {
      result = readActivities();
    } else if (action === 'create') {
      result = createActivity(data);
    } else if (action === 'update') {
      result = updateActivity(rowIndex, data);
    } else if (action === 'delete') {
      result = deleteActivity(rowIndex);
    } else {
      result = { error: 'Invalid action' };
    }
    
    // Return response with CORS headers
    return ContentService.createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    // Return error with CORS headers
    return ContentService.createTextOutput(JSON.stringify({ error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}


/**
 * Initialize the sheet with headers if it doesn't exist
 */
function initializeSheet() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
    // Set headers
    sheet.getRange(1, 1, 1, 5).setValues([['Child Name', 'Activity', 'Date', 'Duration', 'Notes']]);
    // Format header row
    sheet.getRange(1, 1, 1, 5).setFontWeight('bold');
    sheet.getRange(1, 1, 1, 5).setBackground('#667eea');
    sheet.getRange(1, 1, 1, 5).setFontColor('#ffffff');
    sheet.setFrozenRows(1);
  }
  
  return sheet;
}

/**
 * Read all activities from the sheet
 */
function readActivities() {
  const sheet = initializeSheet();
  const data = sheet.getDataRange().getValues();
  
  // Skip header row
  if (data.length <= 1) {
    return [];
  }
  
  const activities = [];
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    activities.push({
      childName: row[0] || '',
      activity: row[1] || '',
      date: row[2] ? formatDate(row[2]) : '',
      duration: row[3] || '',
      notes: row[4] || ''
    });
  }
  
  return activities;
}

/**
 * Create a new activity
 */
function createActivity(activityData) {
  const sheet = initializeSheet();
  const row = [
    activityData.childName || '',
    activityData.activity || '',
    activityData.date || new Date(),
    activityData.duration || '',
    activityData.notes || ''
  ];
  
  sheet.appendRow(row);
  return { success: true, message: 'Activity created successfully' };
}

/**
 * Update an existing activity
 */
function updateActivity(rowIndex, activityData) {
  const sheet = initializeSheet();
  const row = [
    activityData.childName || '',
    activityData.activity || '',
    activityData.date || new Date(),
    activityData.duration || '',
    activityData.notes || ''
  ];
  
  sheet.getRange(rowIndex, 1, 1, 5).setValues([row]);
  return { success: true, message: 'Activity updated successfully' };
}

/**
 * Delete an activity
 */
function deleteActivity(rowIndex) {
  const sheet = initializeSheet();
  sheet.deleteRow(rowIndex);
  return { success: true, message: 'Activity deleted successfully' };
}

/**
 * Format date to YYYY-MM-DD format
 */
function formatDate(date) {
  if (!date) return '';
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

