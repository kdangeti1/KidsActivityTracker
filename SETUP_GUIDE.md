# Quick Setup Guide

## Step-by-Step Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Google Sheets

#### Create Google Sheet
1. Go to https://sheets.google.com
2. Create a new spreadsheet
3. Copy the Spreadsheet ID from the URL (the long string between `/d/` and `/edit`)

#### Set Up Google Apps Script
1. In your Google Sheet, click **Extensions > Apps Script**
2. Delete any default code
3. Open `google-apps-script/Code.gs` from this project
4. Copy all the code
5. Paste into Apps Script editor
6. Replace `YOUR_SPREADSHEET_ID_HERE` with your actual Spreadsheet ID
7. Click **Save** (Ctrl+S or Cmd+S)

#### Deploy as Web App
1. Click **Deploy > New deployment**
2. Click the gear icon ⚙️ and select **Web app**
3. Configure:
   - **Execute as**: Me
   - **Who has access**: Anyone
4. Click **Deploy**
5. Authorize the script when prompted
6. **Copy the Web App URL** (looks like: `https://script.google.com/macros/s/XXXXX/exec`)

### 3. Configure Environment
1. Create a `.env` file in the project root
2. Add your Web App URL:
   ```
   REACT_APP_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   ```

### 4. Update package.json
1. Open `package.json`
2. Replace `YOUR_USERNAME` with your GitHub username in the `homepage` field

### 5. Test Locally
```bash
npm start
```
Visit http://localhost:3000

### 6. Deploy to GitHub Pages

#### Initial Setup
1. Create a GitHub repository named `KidsActivityTracker`
2. Push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/KidsActivityTracker.git
   git push -u origin main
   ```

#### Enable GitHub Pages
1. Go to repository Settings > Pages
2. Under "Source", select **GitHub Actions**
3. The workflow will automatically deploy on push

#### Add Secret (for GitHub Actions)
1. Go to repository Settings > Secrets and variables > Actions
2. Click "New repository secret"
3. Name: `REACT_APP_GOOGLE_SCRIPT_URL`
4. Value: Your Google Apps Script Web App URL
5. Click "Add secret"

#### Deploy
```bash
git add .
git commit -m "Deploy to GitHub Pages"
git push
```

Your app will be available at: `https://YOUR_USERNAME.github.io/KidsActivityTracker`

## Troubleshooting

- **CORS errors**: Make sure Google Apps Script is deployed with "Anyone" access
- **404 on refresh**: This is normal for GitHub Pages with client-side routing
- **Activities not loading**: Check that the Web App URL is correct and the script is authorized

