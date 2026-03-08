# MovieRec Frontend

React frontend for the Apple TV Prototype Movie Recommendation System, featuring a beautiful streaming UI with ML-powered recommendations.

## Features

- 🎬 Browse and discover movies from MovieLens dataset
- 🤖 AI-powered recommendations using 4 ML models (EASE, ItemKNN, NeuralMF, DeepFM)
- 🔍 Advanced movie search
- 👤 User authentication with JWT
- 🎨 Modern dark theme UI matching Apple TV aesthetics
- ⚡ Smooth animations with Framer Motion
- 📱 Responsive design

## Tech Stack

- **React 18** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Framer Motion** - Smooth animations
- **Tailwind CSS v4** - Styling
- **Vite** - Build tool and dev server

## Prerequisites

- Node.js 18+ and npm
- Backend API running on `http://localhost:5555`
- ML API running on `http://localhost:8000`

## Installation

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Create environment file:**
   ```bash
   cp .env.example .env
   ```

3. **Edit `.env` if needed:**
   ```env
   VITE_API_BASE_URL=http://localhost:5555
   VITE_ML_API_URL=http://localhost:8000
   ```

## Running the App

1. **Start the backend services** (in separate terminals):
   ```bash
   # Terminal 1 - Backend API
   cd backend
   source venv/bin/activate
   python run.py

   # Terminal 2 - ML API
   cd api
   source venv/bin/activate
   python api.py
   ```

2. **Start the frontend dev server:**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Open your browser:**
   - Frontend: `http://localhost:5173`

## Usage

### First Time Setup

1. Navigate to `http://localhost:5173`
2. Click "Sign up" to create an account
3. Fill in username, email, and password
4. Login with your credentials

### Getting Movie Recommendations

1. Browse "Available Movies" on the home page
2. Click the **+** button on movies you like
3. Selected movies appear in the "Selected Movies" section
4. Click "Get Recommendations" in the Recommendations section
5. View AI-powered recommendations based on your selections
6. Switch ML models using the dropdown in the header (Ease, ItemKNN, NeuralMF, DeepFM)

### Searching for Movies

1. Click the search icon in the header or navigate to `/search`
2. Enter a movie title
3. Press Enter or click the search button
4. Browse search results

## Project Structure

```
frontend/
├── public/                  # Static assets
├── src/
│   ├── components/          # React components
│   │   ├── AvailableMovies.jsx
│   │   ├── FeaturedCarousel.jsx
│   │   ├── MovieCard.jsx
│   │   ├── Navigation.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── RecommendedSection.jsx
│   │   └── SelectedMovies.jsx
│   ├── context/             # React Context providers
│   │   ├── AuthContext.jsx  # Authentication state
│   │   └── MovieContext.jsx # Movie data and recommendations
│   ├── pages/               # Page components
│   │   ├── HomePage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── MovieDetailPage.jsx
│   │   └── SearchPage.jsx
│   ├── services/            # API services
│   │   ├── api.js          # Axios instance
│   │   ├── authService.js   # Auth API calls
│   │   ├── movieService.js  # Movie API calls
│   │   └── recommendService.js # Recommendation API calls
│   ├── utils/              # Utility functions
│   │   ├── cn.js           # Tailwind class merger
│   │   └── formatters.js   # Data formatters
│   ├── config/             # Configuration
│   │   └── api.js          # API endpoints and constants
│   ├── styles/             # CSS styles
│   │   └── index.css       # Global styles
│   ├── App.jsx             # Main app component with routing
│   └── main.jsx            # React entry point
├── .env.example            # Environment variables template
├── .gitignore              # Git ignore rules
├── index.html              # HTML entry point
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
└── README.md               # This file
```

## API Integration

The frontend connects to two backend services:

### Backend API (Port 5555)
- `/api/movies` - Get all movies
- `/api/movies/search` - Search movies
- `/api/movies/:id` - Get movie details
- `/api/trending` - Get trending movies
- `/api/auth/register` - Register user
- `/api/auth/login` - Login user
- `/api/auth/user` - Get current user

### ML API (Port 8000)
- `/recommend` - Get movie recommendations

## Key Features Explained

### Authentication
- JWT-based authentication
- Token stored in localStorage
- Protected routes redirect to login if not authenticated
- Auth context provides user state globally

### Movie Selection
- Click + button on movie cards to select
- Selected movies highlighted with checkmark
- Clear all button to reset selection
- Selection persists in MovieContext

### ML Model Selection
- Dropdown in header to switch models
- Choice saved in localStorage
- Affects recommendation results
- Available models: EASE, ItemKNN, NeuralMF, DeepFM

### Animations
- Smooth transitions with Framer Motion
- Hover effects on movie cards
- Carousel auto-rotation
- Page transitions

## Building for Production

```bash
npm run build
```

Built files will be in the `dist/` directory.

## Troubleshooting

### Can't connect to backend
- Ensure backend API is running on port 5555
- Ensure ML API is running on port 8000
- Check `.env` file has correct URLs

### Authentication issues
- Clear localStorage and try logging in again
- Check backend database is initialized
- Verify JWT secret is set in backend

### Movies not loading
- Check backend database has movies (run `initialize_ml100k_db.py`)
- Check browser console for API errors
- Verify backend CORS is enabled

## Development Tips

- Use React DevTools to inspect component state
- Check Network tab for API call issues
- MovieContext holds all movie-related state
- AuthContext holds authentication state
- Services abstract API calls for clean code

## Credits

- UI Design: Based on Apple TV+ and Netflix interfaces
- ML Models: EASE, ItemKNN, NeuralMF, DeepFM
- Dataset: MovieLens 100K
- Built with React + Vite + Tailwind CSS

## License

MIT
