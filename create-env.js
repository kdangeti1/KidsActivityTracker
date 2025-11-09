/**
 * Helper script to create .env file
 * Run with: node create-env.js
 */

const fs = require('fs');
const path = require('path');

const envContent = `# Google Apps Script Web App URL
# 
# IMPORTANT: You need to deploy your Google Apps Script first!
#
# Steps to get your Web App URL:
# 1. Go to your Google Sheet: https://docs.google.com/spreadsheets/d/1OUALbbWw78NxEQwx3fxv0VBkeNipzx52aRN-XfHn6aU/edit
# 2. Click Extensions > Apps Script
# 3. Make sure the SPREADSHEET_ID in Code.gs is correct
# 4. Click Deploy > New deployment > Web app
# 5. Set "Execute as: Me" and "Who has access: Anyone"
# 6. Click Deploy and authorize the script
# 7. Copy the Web App URL and paste it below
# 8. Restart your React app (npm start)

REACT_APP_GOOGLE_SCRIPT_URL=
`;

const envPath = path.join(__dirname, '.env');

if (fs.existsSync(envPath)) {
  console.log('⚠️  .env file already exists!');
  console.log('If you want to recreate it, delete the existing .env file first.');
  process.exit(1);
}

fs.writeFileSync(envPath, envContent);
console.log('✅ .env file created successfully!');
console.log('\n📝 Next steps:');
console.log('1. Deploy your Google Apps Script (see QUICK_START.md)');
console.log('2. Add your Web App URL to the .env file');
console.log('3. Restart your React app: npm start');
console.log('\nFor detailed instructions, see QUICK_START.md');

