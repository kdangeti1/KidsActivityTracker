# Troubleshooting Guide

## Issue: "Setup Required" Error Still Appears

If you've set up your `.env` file but still see the error, follow these steps:

### Step 1: Verify .env File

1. Check that `.env` file exists in the project root (same folder as `package.json`)
2. Verify it contains:
   ```
   REACT_APP_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_URL/exec
   ```
3. Make sure there are **no spaces** around the `=` sign
4. Make sure there are **no quotes** around the URL

### Step 2: Restart React App

**IMPORTANT:** React apps read environment variables only when they start. If you created or modified the `.env` file, you MUST restart the app.

1. **Stop the React app:**
   - In the terminal where `npm start` is running, press `Ctrl+C`
   - Wait for it to fully stop

2. **Start it again:**
   ```bash
   npm start
   ```

3. **Wait for the app to compile** (you'll see "Compiled successfully!")

4. **Refresh your browser** (F5 or Ctrl+R)

### Step 3: Verify Web App URL

1. **Open the URL in your browser:**
   - Copy the URL from your `.env` file
   - Add `?action=read` at the end
   - Example: `https://script.google.com/macros/s/XXXXX/exec?action=read`
   - Open it in a browser

2. **Expected result:**
   - You should see `[]` (empty array) if no activities exist
   - Or you should see JSON data with activities
   - **NOT** an error page or "This app isn't verified" message

3. **If you see an error:**
   - The Web App might not be deployed correctly
   - Check that it's deployed with "Anyone" access
   - Verify the script is authorized
   - See "Google Apps Script Setup" below

### Step 4: Check Browser Console

1. Open your browser's Developer Tools (F12)
2. Go to the **Console** tab
3. Look for error messages
4. Common errors:
   - **CORS error**: Web App is not deployed with "Anyone" access
   - **404 error**: Web App URL is incorrect
   - **Network error**: Check your internet connection

### Step 5: Verify Google Apps Script

1. **Go to your Google Sheet:**
   - https://docs.google.com/spreadsheets/d/1OUALbbWw78NxEQwx3fxv0VBkeNipzx52aRN-XfHn6aU/edit

2. **Open Apps Script:**
   - Click **Extensions > Apps Script**

3. **Check the script:**
   - Verify `SPREADSHEET_ID` is set to: `1OUALbbWw78NxEQwx3fxv0VBkeNipzx52aRN-XfHn6aU`
   - Make sure the code is saved

4. **Check deployment:**
   - Click **Deploy > Manage deployments**
   - Verify there's an active deployment
   - Check that "Who has access" is set to **"Anyone"**
   - If not, create a new deployment with correct settings

5. **Test the script:**
   - In Apps Script editor, click the function dropdown
   - Select `doGet`
   - Click the Run button (▶️)
   - Authorize if prompted
   - Check the Execution log for errors

## Common Issues

### Issue: "This app isn't verified"

**Solution:**
1. Click "Advanced" 
2. Click "Go to [Project Name] (unsafe)"
3. Click "Allow"

### Issue: CORS Error in Browser Console

**Solution:**
- Make sure Web App is deployed with "Who has access: Anyone"
- Redeploy the Web App if needed

### Issue: Environment Variable Not Loading

**Solution:**
1. Make sure the variable name starts with `REACT_APP_`
2. Restart the React app after changing `.env`
3. Clear browser cache and hard refresh (Ctrl+Shift+R)

### Issue: Activities Not Saving

**Solution:**
1. Check browser console for errors
2. Verify the Web App URL is correct
3. Check that the script has permission to edit the sheet
4. Verify the Spreadsheet ID in the script matches your sheet

## Still Having Issues?

1. Check the browser console (F12) for detailed error messages
2. Verify all steps in `QUICK_START.md`
3. Make sure you've authorized the Google Apps Script
4. Try creating a new deployment of the Web App
5. Verify your Google Sheet is accessible and editable

## Test Your Setup

You can test if your Web App is working by opening this URL in your browser (replace with your URL):
```
https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec?action=read
```

You should see either:
- `[]` (empty array - this is correct if you have no activities)
- `[{...}]` (array with activity objects)

If you see an error page, the Web App is not set up correctly.

