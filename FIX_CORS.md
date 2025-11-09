# Fix CORS Error - Step by Step Guide

## The Problem 
You're seeing a CORS (Cross-Origin Resource Sharing) error because Google Apps Script Web Apps have restrictions on GET requests from browsers. 

## The Solution
I've updated the code to use POST requests instead of GET, which resolves the CORS issue. You need to update your Google Apps Script with the new code.

## Steps to Fix

### Step 1: Update Google Apps Script Code

1. **Go to your Google Sheet:**
   - Open: https://docs.google.com/spreadsheets/d/1OUALbbWw78NxEQwx3fxv0VBkeNipzx52aRN-XfHn6aU/edit
   - (Or use your sheet URL)

2. **Open Apps Script:**
   - Click **Extensions > Apps Script**

3. **Replace the Code:**
   - Open the file `google-apps-script/Code.gs` from this project
   - **Copy ALL the code** from that file
   - In Apps Script editor, **select all** (Ctrl+A) and **delete**
   - **Paste** the new code

4. **Verify the Spreadsheet ID:**
   - Make sure line 16 has your correct Spreadsheet ID:
   ```javascript
   const SPREADSHEET_ID = '1OUALbbWw78NxEQwx3fxv0VBkeNipzx52aRN-XfHn6aU';
   ```
   - (Replace with your actual Spreadsheet ID if different)

5. **Save the Script:**
   - Click the save icon (💾) or press Ctrl+S
   - Name it "Kids Activity Tracker Backend" if prompted

### Step 2: Redeploy the Web App

**IMPORTANT:** You MUST create a NEW deployment (not just update the existing one) for the changes to take effect.

1. **Create New Deployment:**
   - Click **Deploy > New deployment**
   - Click the gear icon ⚙️ next to "Select type"
   - Choose **Web app**

2. **Configure Deployment:**
   - **Description**: "Kids Activity Tracker API v2" (or any name)
   - **Execute as**: Me (your email)
   - **Who has access**: **Anyone** (THIS IS CRITICAL!)
   - Click **Deploy**

3. **Authorize if Needed:**
   - If prompted, click **Authorize access**
   - Choose your Google account
   - Click **Advanced > Go to [Project Name] (unsafe)**
   - Click **Allow**

4. **Copy the NEW Web App URL:**
   - After deployment, you'll see a Web App URL
   - **Copy this URL** - it might be different from the old one
   - It looks like: `https://script.google.com/macros/s/XXXXX/exec`

### Step 3: Update .env File

1. **Open the `.env` file** in your project root

2. **Update the URL:**
   - Replace the old URL with the NEW Web App URL from Step 2
   ```
   REACT_APP_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_NEW_URL/exec
   ```

3. **Save the file**

### Step 4: Restart React App

1. **Stop the React app:**
   - In the terminal, press `Ctrl+C`
   - Wait for it to fully stop

2. **Start it again:**
   ```bash
   npm start
   ```

3. **Wait for compilation:**
   - Wait until you see "Compiled successfully!"

4. **Refresh your browser:**
   - Press F5 or Ctrl+R to refresh
   - The CORS error should be gone!

## What Changed?

1. **React App (sheetsService.js):**
   - Changed from `axios.get()` to `axios.post()` for reading activities
   - This avoids CORS restrictions that apply to GET requests

2. **Google Apps Script (Code.gs):**
   - Unified request handling for both GET and POST
   - Better error handling
   - Supports POST requests for all operations

## Verification

After following these steps:

1. **Check the browser console:**
   - Open Developer Tools (F12)
   - Go to Console tab
   - There should be NO CORS errors

2. **Test the app:**
   - You should see either:
     - An empty state ("No activities tracked yet")
     - A list of activities
   - You should NOT see the "Setup Required" error

3. **Test adding an activity:**
   - Click "Add Activity"
   - Fill in the form
   - Submit
   - The activity should appear in the list

## Still Having Issues?

If you still see CORS errors:

1. **Verify Web App Deployment:**
   - Make sure "Who has access" is set to **"Anyone"**
   - Not "Only myself" or "Anyone with Google account"

2. **Check the Web App URL:**
   - Make sure you're using the NEW deployment URL
   - Old deployments won't have the updated code

3. **Clear Browser Cache:**
   - Press Ctrl+Shift+R to hard refresh
   - Or clear browser cache

4. **Check Browser Console:**
   - Look for specific error messages
   - Share the error if you need more help

## Why This Works

Google Apps Script Web Apps automatically handle CORS for POST requests when deployed with "Anyone" access. GET requests have stricter CORS policies that can cause issues from browser-based applications. By using POST for all operations, we avoid these restrictions entirely.

