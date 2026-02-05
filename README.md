# Blog App Frontend

A modern blog application built with Next.js and Firebase.

## Features

- User authentication (Register/Login)
- Create and publish blog posts
- Save drafts
- Edit and delete your own posts
- View all public posts
- Responsive design

## Tech Stack

- Next.js 14
- React 18
- Firebase Authentication
- Backend API integration
- CSS Modules

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
```bash
cp .env.local .env.local
# Update with your Firebase credentials
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/              # Next.js pages
├── components/       # Reusable components
├── context/          # React Context
├── firebase/         # Firebase configuration
├── hooks/            # Custom hooks
├── styles/           # Global styles
└── utils/            # Utility functions
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
