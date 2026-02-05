# BlogApp Frontend - Setup Guide

## 🎯 Features Implemented

### Authentication
- ✅ User Registration with Firebase Auth
- ✅ User Login with email/password
- ✅ User Logout
- ✅ Protected Routes with AuthGuard
- ✅ Persistent Authentication State

### Post Management
- ✅ Create new posts
- ✅ Edit existing posts
- ✅ Delete posts
- ✅ Save as draft or publish
- ✅ View all public posts
- ✅ View user's published posts
- ✅ View user's drafts
- ✅ Post details page with author info

### UI Components
- ✅ Reusable Button component
- ✅ Input & Textarea components with validation
- ✅ Loading spinner
- ✅ Alert notifications
- ✅ Responsive Navbar with auth state
- ✅ Footer
- ✅ Post cards with actions
- ✅ Post list with empty states

### Pages
- ✅ Home page (public posts)
- ✅ Login page
- ✅ Register page
- ✅ Dashboard (user's posts)
- ✅ Drafts page
- ✅ Create post page
- ✅ Edit post page
- ✅ Post details page
- ✅ 404 Not Found page

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
cd blogapp-frontend
npm install
```

### 2. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Authentication** → Email/Password
4. Enable **Firestore Database**
5. Create a Firestore database with these rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /posts/{postId} {
      // Allow reading published posts
      allow read: if resource.data.status == 'published' || request.auth != null && resource.data.authorId == request.auth.uid;
      
      // Allow creating posts if authenticated
      allow create: if request.auth != null && request.resource.data.authorId == request.auth.uid;
      
      // Allow updating/deleting only own posts
      allow update, delete: if request.auth != null && resource.data.authorId == request.auth.uid;
    }
  }
}
```

6. Get your Firebase config from Project Settings
7. Update `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Build for Production

```bash
npm run build
npm start
```

## 📂 Project Structure

```
src/
├── app/                          # Next.js 14 App Router pages
│   ├── page.jsx                 # Home page (/)
│   ├── layout.jsx               # Root layout with providers
│   ├── globals.css              # Global styles
│   ├── auth/
│   │   ├── login/page.jsx      # Login page
│   │   └── register/page.jsx   # Register page
│   ├── dashboard/
│   │   ├── page.jsx            # User's published posts
│   │   ├── create/page.jsx     # Create new post
│   │   ├── edit/[id]/page.jsx  # Edit post
│   │   └── drafts/page.jsx     # User's drafts
│   └── posts/
│       └── [id]/page.jsx       # Post details
├── components/
│   ├── auth/
│   │   └── AuthGuard.jsx       # Protected route wrapper
│   ├── layout/
│   │   ├── Navbar.jsx          # Navigation bar
│   │   └── Footer.jsx          # Footer
│   ├── posts/
│   │   ├── PostCard.jsx        # Single post card
│   │   ├── PostForm.jsx        # Create/Edit post form
│   │   └── PostList.jsx        # List of posts
│   └── ui/
│       ├── Alert.jsx           # Alert notifications
│       ├── Button.jsx          # Button component
│       ├── Input.jsx           # Input/Textarea
│       └── Loader.jsx          # Loading spinner
├── context/
│   └── AuthContext.jsx         # Authentication context
├── firebase/
│   ├── firebaseConfig.js       # Firebase initialization
│   ├── authService.js          # Auth operations
│   └── postService.js          # Post CRUD operations
├── hooks/
│   ├── useAuth.js              # Auth hook
│   └── usePosts.js             # Posts hook
├── styles/
│   └── theme.css               # CSS variables
└── utils/
    └── formatDate.js           # Date formatting
```

## 🎨 Features & Functionality

### User Authentication
- Users can register with name, email, and password
- Login persists across sessions
- Protected routes redirect to login
- Logout functionality

### Post Operations

**Create Post:**
- Navigate to Dashboard → "Create Post"
- Fill in title, excerpt (optional), and content
- Save as draft or publish immediately

**Edit Post:**
- Click "Edit" on any of your posts
- Modify content
- Change status between draft/published

**Delete Post:**
- Click "Delete" on any of your posts
- Confirmation dialog prevents accidents

**View Posts:**
- Home: All public posts
- Dashboard: Your published posts
- Drafts: Your unpublished posts

## 🔒 Security Features

- Client-side route protection with AuthGuard
- Firestore security rules enforce server-side authorization
- Only post authors can edit/delete their posts
- Drafts only visible to their authors

## 🎯 Next Steps

1. Add rich text editor (e.g., TipTap, Quill)
2. Add image upload support
3. Add categories/tags filtering
4. Add search functionality
5. Add user profiles
6. Add comments on posts
7. Add like/bookmark features
8. Add pagination for posts

## 📱 Responsive Design

The app is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🐛 Troubleshooting

**Firebase errors:**
- Check `.env.local` has correct values
- Ensure Firebase Auth & Firestore are enabled
- Verify Firestore security rules are set

**Build errors:**
- Run `npm install` to ensure all dependencies
- Clear `.next` folder: `rm -rf .next`
- Check Node.js version (16+)

## 🤝 Support

For issues or questions, check:
- Firebase Documentation
- Next.js Documentation
- React Documentation

---

**Happy Blogging! 📝**
