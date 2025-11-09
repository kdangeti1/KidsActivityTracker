# Quick Start - Fix "Google Script URL is not configured" Error

## The Problem
You're seeing this error because the React app can't find the Google Apps Script Web App URL.

## The Solution - 3 Steps

### Step 1: Fix Google Apps Script ✅ (Already Done)
The Spreadsheet ID in `google-apps-script/Code.gs` has been corrected. It now uses just the ID: `1OUALbbWw78NxEQwx3fxv0VBkeNipzx52aRN-XfHn6aU`

### Step 2: Deploy Google Apps Script (Get Web App URL)

1. **Open your Google Sheet**
   - Go to: https://docs.google.com/spreadsheets/d/1OUALbbWw78NxEQwx3fxv0VBkeNipzx52aRN-XfHn6aU/edit

2. **Open Apps Script**
   - Click **Extensions > Apps Script**

3. **Paste the Code**
   - Open `google-apps-script/Code.gs` from this project
   - Copy all the code
   - Paste it into the Apps Script editor (replace any existing code)
   - The Spreadsheet ID should already be set correctly

4. **Save the Script**
   - Click the save icon (💾) or press Ctrl+S
   - Name it "Kids Activity Tracker Backend"

5. **Deploy as Web App**
   - Click **Deploy > New deployment**
   - Click the gear icon ⚙️ next to "Select type"
   - Choose **Web app**
   - Configure:
     - **Description**: "Kids Activity Tracker API"
     - **Execute as**: Me (your email)
     - **Who has access**: Anyone (important!)
   - Click **Deploy**

6. **Authorize the Script**
   - Click **Authorize access**
   - Choose your Google account
   - Click **Advanced > Go to [Project Name] (unsafe)**
   - Click **Allow**

7. **Copy the Web App URL**
   - After deployment, you'll see a Web App URL
   - It looks like: `https://script.google.com/macros/s/AKfycby.../exec`
   - **Copy this URL** (you'll need it in Step 3)

### Step 3: Configure React App

1. **Open the `.env` file** in your project root

2. **Paste your Web App URL**
   ```
   REACT_APP_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_ACTUAL_URL_HERE/exec
   ```
   Replace `YOUR_ACTUAL_URL_HERE` with the URL you copied in Step 2

3. **Save the `.env` file**

4. **Restart your React app**
   - Stop the current app (Ctrl+C in terminal)
   - Start it again: `npm start`

5. **Test the app**
   - The error should be gone
   - You should be able to add activities
   - Check your Google Sheet - you should see a new "Activities" sheet with headers

## Troubleshooting

### Still seeing the error?
- Make sure you saved the `.env` file
- Make sure you restarted the React app after adding the URL
- Check that the URL in `.env` starts with `https://script.google.com/macros/s/`
- Verify the Web App is deployed with "Anyone" access

### Getting CORS errors?
- Make sure the Web App is deployed with "Who has access: Anyone"
- Try redeploying the Web App

### Activities not saving?
- Check the browser console for errors
- Verify the Spreadsheet ID in the Apps Script is correct
- Make sure you authorized the script properly

### Need help?
- Check the browser console (F12) for detailed error messages
- Verify your Google Sheet is accessible
- Make sure the Apps Script has the correct permissions

## What's Next?

Once everything is working:
1. Add your first activity using the "Add Activity" button
2. View activities in the list
3. Edit or delete activities as needed
4. Deploy to GitHub Pages (see README.md)

---

**Note**: The `.env` file is in `.gitignore`, so your Web App URL won't be committed to GitHub. For GitHub Pages deployment, you'll need to add it as a GitHub Secret (see README.md).

