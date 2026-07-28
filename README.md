# SocialPulse — Social Media Composer

A full-stack social media management platform built with React, Node.js, Express, and MongoDB. Create, preview, schedule, and publish posts across Instagram, Facebook, X (Twitter), and LinkedIn from a unified dark-themed interface with neon accents.

## Features

- 🎨 **Dark Glassmorphism UI** with neon cyan/purple accents
- 📝 **Post Composer** with real-time character counters per platform
- 📱 **Live Platform Previews** mimicking Instagram, Facebook, X (Twitter), LinkedIn
- 🖼️ **Media Upload** with drag-and-drop, progress bars, and thumbnails
- ✅ **Platform Validation** enforcing character limits, file sizes, and formats
- ⏰ **Post Scheduling** with quick presets and custom date/time
- 🚀 **Mock Publishing** simulating successful publication with status tracking
- 📊 **Dashboard** with stats, platform distribution, and recent activity
- 🤖 **AI Caption Suggestions** (Gemini API or template fallback)
- 🔐 **JWT Authentication** with secure password hashing
- 📋 **Post History** with filters, search, and draft management

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Styling | Vanilla CSS (Dark Glassmorphism) |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcrypt |
| File Upload | Multer (local storage) |
| Scheduler | node-cron |
| AI | Google Gemini API (optional) |

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

### 1. Start MongoDB

```bash
# If using local MongoDB
mongod
```

### 2. Start the Backend

```bash
cd server
npm install
npm run dev
```

Server runs on `http://localhost:5000`

### 3. Start the Frontend

```bash
cd client
npm install
npm run dev
```

Client runs on `http://localhost:5173`

### 4. Environment Variables

Edit `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/social-media-composer
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
GEMINI_API_KEY=           # Optional: for AI captions
```

## Platform Validation Rules

| Platform | Max Chars | Image Max | Video Max | Image Formats | Video Formats |
|----------|----------|-----------|-----------|---------------|---------------|
| Instagram | 2,200 | 2 MB | 12 MB | JPG, PNG | MP4, MOV |
| Facebook | 63,206 | 2 MB | 12 MB | JPG, PNG, GIF | MP4, MOV |
| X (Twitter) | 280 | 5 MB | 15 MB | JPG, PNG, GIF | MP4 |
| LinkedIn | 3,000 | 2 MB | 12 MB | JPG, PNG, GIF | MP4 |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login, get JWT |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/posts` | Get all posts (with filters) |
| POST | `/api/posts` | Create new post |
| PUT | `/api/posts/:id` | Update post |
| DELETE | `/api/posts/:id` | Delete post |
| POST | `/api/posts/:id/publish` | Publish post (mock) |
| POST | `/api/posts/:id/schedule` | Schedule post |
| POST | `/api/media/upload` | Upload media file |
| POST | `/api/ai/suggest` | Generate AI captions |
