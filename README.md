# 👶 Kids Activity Tracker

A beautiful, responsive React web application for tracking kids' activities using Google Sheets as the backend. Deploy to GitHub Pages for access from anywhere on any device.

## Features

- ✅ Add, view, edit, and delete activities
- ✅ Track child name, activity, date, duration, and notes
- ✅ Beautiful, modern UI with responsive design
- ✅ Works on mobile, tablet, and desktop
- ✅ Google Sheets as backend (no database setup required)
- ✅ Deployed on GitHub Pages (free hosting)

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Google account (for Google Sheets)
- GitHub account (for deployment)

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/KidsActivityTracker.git
cd KidsActivityTracker
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Google Sheets Backend

#### Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new blank spreadsheet
3. Name it "Kids Activity Tracker" (or any name you prefer)
4. Copy the Spreadsheet ID from the URL:
   - URL format: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`
   - Copy the `SPREADSHEET_ID` part

#### Step 2: Create Google Apps Script

1. In your Google Sheet, go to **Extensions > Apps Script**
2. Delete any existing code
3. Open the file `google-apps-script/Code.gs` from this project
4. Copy the entire code
5. Paste it into the Apps Script editor
6. Replace `YOUR_SPREADSHEET_ID_HERE` with your actual Spreadsheet ID
7. Save the project (Ctrl+S or Cmd+S)
8. Name it "Kids Activity Tracker Backend"

#### Step 3: Deploy as Web App

1. Click on **Deploy > New deployment**
2. Click the gear icon ⚙️ next to "Select type" and choose **Web app**
3. Set the following:
   - **Description**: "Kids Activity Tracker API"
   - **Execute as**: Me (your email)
   - **Who has access**: Anyone
4. Click **Deploy**
5. Authorize the script (click "Authorize access" and grant permissions)
6. Copy the **Web App URL** (it will look like: `https://script.google.com/macros/s/XXXXX/exec`)

### 4. Configure Environment Variables

1. Copy the `.env.example` file to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Open `.env` and paste your Web App URL:
   ```
   REACT_APP_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   ```

### 5. Update GitHub Pages Homepage

1. Open `package.json`
2. Replace `YOUR_USERNAME` in the `homepage` field with your GitHub username:
   ```json
   "homepage": "https://YOUR_USERNAME.github.io/KidsActivityTracker"
   ```

### 6. Run Locally

```bash
npm start
```

The app will open at `http://localhost:3000`

## Deployment to GitHub Pages

### Option 1: GitHub Actions (Recommended)

#### 1. Create GitHub Repository

1. Go to [GitHub](https://github.com) and create a new repository
2. Name it `KidsActivityTracker` (or match your `package.json` homepage)
3. Don't initialize with README (you already have one)

#### 2. Push Code to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Kids Activity Tracker"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/KidsActivityTracker.git
git push -u origin main
```

#### 3. Add GitHub Secret

1. Go to your repository on GitHub
2. Click **Settings > Secrets and variables > Actions**
3. Click **New repository secret**
4. Name: `REACT_APP_GOOGLE_SCRIPT_URL`
5. Value: Your Google Apps Script Web App URL
6. Click **Add secret**

#### 4. Configure GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings > Pages**
3. Under "Source", select **GitHub Actions**
4. The deployment will be triggered automatically when you push to main

#### 5. Deploy

Push your code to trigger deployment:

```bash
git add .
git commit -m "Deploy to GitHub Pages"
git push
```

#### 6. Access Your App

After deployment (usually takes 1-2 minutes), your app will be available at:
```
https://YOUR_USERNAME.github.io/KidsActivityTracker
```

### Option 2: Manual Deployment with gh-pages

1. Update `package.json` homepage field with your GitHub Pages URL
2. Run:
   ```bash
   npm run deploy
   ```
3. Go to repository Settings > Pages and select the `gh-pages` branch as source

**Note:** This app uses HashRouter for routing, which works seamlessly with GitHub Pages without any additional configuration.

## Project Structure

```
KidsActivityTracker/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ActivityList.js
│   │   ├── ActivityList.css
│   │   ├── AddActivity.js
│   │   ├── AddActivity.css
│   │   ├── Header.js
│   │   └── Header.css
│   ├── services/
│   │   └── sheetsService.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── google-apps-script/
│   └── Code.gs
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

## Usage

1. **Add Activity**: Click "Add Activity" button, fill in the form, and submit
2. **View Activities**: All activities are displayed in cards on the home page
3. **Edit Activity**: Click the edit icon (✏️) on any activity card
4. **Delete Activity**: Click the delete icon (🗑️) on any activity card

## Troubleshooting

### App shows "Failed to load activities"

- Check that your Google Apps Script Web App URL is correct in `.env`
- Ensure the Web App is deployed with "Anyone" access
- Verify the Spreadsheet ID in the Apps Script code is correct
- Check browser console for detailed error messages

### Activities not saving

- Ensure the Google Apps Script has proper permissions
- Check that the script is authorized to access your Google Sheet
- Verify the Web App URL is accessible (try opening it in a browser)

### Deployment issues

- Make sure `package.json` has the correct homepage URL
- Check that `gh-pages` is installed: `npm install --save-dev gh-pages`
- Verify you're pushing to the correct GitHub repository

## Security Notes

- The Google Apps Script Web App is set to "Anyone" access, which means anyone with the URL can access your sheet
- For better security, consider:
  - Using Google OAuth for authentication
  - Implementing API keys
  - Using a private repository with GitHub Pages
  - Adding authentication to the React app

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please open an issue on GitHub.

---

Made with ❤️ for tracking kids' activities

