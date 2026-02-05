# BlogApp - Modern Blogging Platform

A full-featured blog application built with Next.js 14, Firebase, and Firestore. Features user authentication, post management, and role-based access control.

## Features

- User Authentication - Register/Login with email and password
- Post Management - Create, edit, delete, and publish blog posts
- Draft System - Save posts as drafts before publishing
- Role-Based Access - Admin dashboard for user management (optional)
- Responsive Design - Clean, modern UI with blue gradient navbar
- Real-time Data - Powered by Firebase Firestore
- Slug-Based URLs - SEO-friendly post URLs

## Tech Stack

- Frontend: Next.js 14 (App Router), React 18
- Authentication: Firebase Authentication
- Database: Firebase Firestore
- Styling: CSS Modules
- Deployment: Firebase Hosting (optional)

---

## Prerequisites

- Node.js 18+ and npm/pnpm
- Firebase account ([console.firebase.google.com](https://console.firebase.google.com))
- Git (for cloning the repository)

---

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd blogapp-frontend
```

### 2. Install Dependencies

```bash
npm install
# or
pnpm install
```

### 3. Firebase Configuration

#### A. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name (e.g., "blogapp")
4. Enable Google Analytics (optional)
5. Click "Create project"

#### B. Enable Firebase Services

**Authentication:**
1. In Firebase Console, go to **Authentication** → **Get started**
2. Click **Sign-in method** tab
3. Enable **Email/Password** provider
4. Click **Save**

**Firestore Database:**
1. Go to **Firestore Database** → **Create database**
2. Choose **Start in production mode**
3. Select your preferred location
4. Click **Enable**

#### C. Get Firebase Config

1. In Firebase Console, click the **gear icon** (⚙️) → **Project settings**
2. Scroll down to "Your apps" section
3. Click the **Web** icon (`</>`) to add a web app
4. Register app with a nickname (e.g., "BlogApp Web")
5. Copy the `firebaseConfig` object

#### D. Create Environment File

Create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

**Important:** Replace all `your_*` placeholders with actual values from Firebase config.

### 4. Deploy Firestore Rules

```bash
# Install Firebase CLI if not already installed
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase (if not done)
firebase init firestore
# Select your project
# Use existing firestore.rules and firestore.indexes.json

# Deploy rules and indexes
firebase deploy --only firestore
```

### 5. Run Development Server

```bash
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Firebase Configuration Files

### firebaseConfig.js
Located at `src/firebase/firebaseConfig.js` - initializes Firebase app with your credentials.

### firestore.rules
Defines security rules for Firestore database:
- Who can read/write data
- Field validation
- Authentication checks

### firestore.indexes.json
Defines composite indexes for complex queries (sorting, filtering).

---

## Public vs Private Access Logic

### Authentication Levels

#### 1. **Public Access (No Login Required)**
- ✅ View published blog posts on home page
- ✅ Read individual post details
- ✅ Access register/login pages

**Firestore Rule:**
```javascript
allow read: if resource.data.published == true;
```

#### 2. **Authenticated Access (Logged In Users)**
- ✅ Create new blog posts
- ✅ Edit their own posts
- ✅ Delete their own posts
- ✅ Save posts as drafts
- ✅ View their own unpublished posts

**Firestore Rules:**
```javascript
// Create posts
allow create: if isAuthenticated() 
           && request.resource.data.authId == request.auth.uid;

// Update own posts
allow update: if isOwner(resource.data.authId);

// Delete own posts  
allow delete: if isOwner(resource.data.authId);
```

#### 3. **Admin Access (Role-Based)**
- ✅ All authenticated user permissions
- ✅ View all users in admin dashboard (`/admin`)
- ✅ Approve/reject user registrations (optional feature)
- ✅ Promote users to admin role
- ✅ Edit/delete any user's posts

**Firestore Rule:**
```javascript
function isAdmin() {
  return isAuthenticated() && 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
}

allow update, delete: if isAdmin();
```

### Data Visibility Rules

| Resource | Public | Authenticated | Admin |
|----------|--------|---------------|-------|
| Published Posts | ✅ Read | ✅ Read, Create Own | ✅ Full Access |
| Draft Posts | ❌ | ✅ Own Drafts Only | ✅ All Drafts |
| User Profiles | ❌ | ✅ Own Profile | ✅ All Profiles |
| User List | ❌ | ❌ | ✅ Full Access |

### Post Privacy States

**Published Posts** (`published: true`):
- Visible to everyone on home page
- Indexed for search
- Publicly accessible via slug URL

**Draft Posts** (`published: false`):
- Only visible to post author
- Accessible via dashboard → Drafts
- Not shown on public home page
- Can be edited and published later

### Security Implementation

**Client-Side Guards:**
- `AuthGuard` - Protects routes requiring login
- `AuthorGuard` - Protects routes requiring approval (optional)

**Server-Side Security:**
- Firestore rules enforce all access control
- Client-side guards are only for UX (can be bypassed)
- Database rules are the actual security layer

---

## Project Structure

```
blogapp-frontend/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── auth/              # Authentication pages
│   │   │   ├── login/         # Login page
│   │   │   └── register/      # Registration page
│   │   ├── dashboard/         # User dashboard
│   │   │   ├── create/        # Create post page
│   │   │   ├── drafts/        # Drafts page
│   │   │   └── edit/[id]/     # Edit post page
│   │   ├── posts/[id]/        # Post detail page
│   │   └── admin/             # Admin dashboard (optional)
│   ├── components/
│   │   ├── auth/              # Auth guard components
│   │   ├── layout/            # Navbar, Footer
│   │   ├── posts/             # Post-related components
│   │   └── ui/                # Reusable UI components
│   ├── context/
│   │   └── AuthContext.jsx    # Authentication context
│   ├── firebase/
│   │   ├── firebaseConfig.js  # Firebase initialization
│   │   ├── authService.js     # Auth operations
│   │   ├── postService.js     # Post CRUD operations
│   │   └── userService.js     # User management
│   ├── hooks/
│   │   ├── useAuth.js         # Auth hook
│   │   └── usePosts.js        # Posts hook
│   ├── utils/
│   │   ├── formatDate.js      # Date formatting
│   │   └── slugify.js         # URL slug generation
│   └── styles/
│       └── theme.css          # Global theme variables
├── public/                     # Static assets
├── firestore.rules            # Firestore security rules
├── firestore.indexes.json     # Firestore indexes
├── .env.local                 # Environment variables (create this)
└── package.json

```

---

## Available Scripts

```bash
# Development
npm run dev          # Start dev server (http://localhost:3000)

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint

# Firebase
firebase deploy --only firestore        # Deploy rules & indexes
firebase deploy --only hosting          # Deploy to Firebase Hosting
```

---

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase API key | `AIzaSyC...` |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Auth domain | `myapp.firebaseapp.com` |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Project ID | `myapp-12345` |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Storage bucket | `myapp.appspot.com` |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Sender ID | `123456789` |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | App ID | `1:123:web:abc` |

---

## Troubleshooting

### "Module not found" errors
```bash
rm -rf node_modules package-lock.json
npm install
```

### "Missing or insufficient permissions" on Firestore
```bash
firebase deploy --only firestore:rules
```

### Firebase config errors
- Verify `.env.local` has all variables
- Check values match Firebase Console exactly
- Restart dev server after changing .env

### Posts not showing
- Check Firestore indexes are deployed
- Verify post has `published: true`
- Check browser console for errors

---

## First Time Setup Checklist

- [ ] Create Firebase project
- [ ] Enable Email/Password authentication
- [ ] Create Firestore database
- [ ] Get Firebase config and add to `.env.local`
- [ ] Install dependencies (`npm install`)
- [ ] Deploy Firestore rules (`firebase deploy --only firestore`)
- [ ] Start dev server (`npm run dev`)
- [ ] Register your first user
- [ ] Create a test post

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the MIT License.

---

## Support

For issues and questions:
- Check the troubleshooting section above
- Review Firebase Console for any service issues
- Check browser console for client-side errors
- Review Firestore rules for permission issues
