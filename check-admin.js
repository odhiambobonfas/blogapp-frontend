// Quick check script - paste your Firebase config and user ID below
const admin = require('firebase-admin');

// Instructions:
// 1. Go to Firebase Console > Project Settings > Service Accounts
// 2. Click "Generate new private key"
// 3. Or manually check: Firestore Database > users > [your-user-id] > role field

console.log('\n=== How to Verify Admin Status ===\n');
console.log('1. Open Firebase Console: https://console.firebase.google.com/');
console.log('2. Select your project: blogapp-18653');
console.log('3. Go to Firestore Database');
console.log('4. Navigate to "users" collection');
console.log('5. Find your user document (your UID)');
console.log('6. Check the "role" field - it should be "admin"');
console.log('7. Check the "approved" field - it should be true\n');
console.log('If the role is not "admin", edit it to "admin" and set approved to true\n');
