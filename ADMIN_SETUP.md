# Admin Setup Instructions

## Make First User Admin

After registering your first account, you need to manually set it as admin in Firebase Console:

1. Go to [Firebase Console](https://console.firebase.google.com/project/blogapp-18653/firestore)
2. Navigate to Firestore Database
3. Click on the `users` collection
4. Find your user document (it will have your UID as the document ID)
5. Click on the document
6. Edit the fields:
   - Change `role` from `pending` to `admin`
   - Change `approved` from `false` to `true`
7. Save the changes

Now you can:
- Access the Admin Dashboard at `/admin`
- Approve other users to become authors
- Manage all posts and users

## Key Features Implemented

### User System
- **Pending Status**: New users start as pending and cannot create posts
- **Author Approval**: Admins approve users to become authors
- **Admin Role**: Admins can manage all users and posts

### Post System
- **Slug-based URLs**: Posts use SEO-friendly slugs
- **Pagination**: Ready for large numbers of posts
- **Protected Creation**: Only approved authors can create posts

### Admin Dashboard (`/admin`)
- View all users
- Approve/reject author requests
- Promote users to admin
- See statistics

## User Roles

1. **Pending** (default for new users)
   - Cannot create posts
   - Can only read published posts
   - Waiting for admin approval

2. **Author** (approved users)
   - Can create and manage their own posts
   - Can publish or save as drafts

3. **Admin**
   - All author permissions
   - Can approve/reject users
   - Can manage all posts
   - Can promote users to admin

## Testing

1. Register a new account
2. Make it admin (follow steps above)
3. Register another test account
4. Log in as admin and approve the test account
5. Log in as test account and verify you can create posts
