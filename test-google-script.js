/**
 * Test script to verify Google Apps Script Web App is accessible
 * Run with: node test-google-script.js
 */

const axios = require('axios');
require('dotenv').config();

const GOOGLE_SCRIPT_URL = process.env.REACT_APP_GOOGLE_SCRIPT_URL;

if (!GOOGLE_SCRIPT_URL) {
  console.error('❌ REACT_APP_GOOGLE_SCRIPT_URL is not set in .env file');
  process.exit(1);
}

console.log('🧪 Testing Google Apps Script Web App...');
console.log('📍 URL:', GOOGLE_SCRIPT_URL);
console.log('');

// Test GET request (read activities)
axios.get(GOOGLE_SCRIPT_URL, {
  params: {
    action: 'read'
  }
})
  .then(response => {
    console.log('✅ SUCCESS! Web App is accessible');
    console.log('📊 Response:', JSON.stringify(response.data, null, 2));
    console.log('');
    console.log('🎉 Your Google Apps Script is working correctly!');
    console.log('💡 If the React app still shows an error, try:');
    console.log('   1. Stop the React app (Ctrl+C)');
    console.log('   2. Restart it: npm start');
  })
  .catch(error => {
    console.error('❌ ERROR: Web App is not accessible');
    console.error('');
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    } else if (error.request) {
      console.error('No response received. Possible issues:');
      console.error('  - Web App is not deployed');
      console.error('  - Web App permissions are not set to "Anyone"');
      console.error('  - URL is incorrect');
      console.error('  - Network/CORS issue');
    } else {
      console.error('Error:', error.message);
    }
    console.error('');
    console.error('🔧 Troubleshooting steps:');
    console.error('   1. Verify the Web App URL in Google Apps Script');
    console.error('   2. Check that Web App is deployed with "Anyone" access');
    console.error('   3. Make sure the script is authorized');
    console.error('   4. Try opening the URL directly in a browser');
    process.exit(1);
  });

