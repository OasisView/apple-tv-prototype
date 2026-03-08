# Frontend Setup Guide

Complete setup instructions for the MovieRec React frontend.

## Quick Start (5 minutes)

```bash
# 1. Navigate to frontend directory
cd frontend

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env

# 4. Start the dev server
npm run dev
```

Then open http://localhost:5173 in your browser!

## Detailed Setup

### 1. Prerequisites

Ensure you have:
- **Node.js 18+** and npm installed
- **Backend API** running on port 5555
- **ML API** running on port 8000

Check Node version:
```bash
node --version  # Should be v18 or higher
npm --version
```

### 2. Install Dependencies

From the `frontend/` directory:

```bash
npm install
```

This will install:
- React 18.3.1
- React Router DOM
- Axios (API client)
- Framer Motion (animations)
- Tailwind CSS v4
- Lucide React (icons)
- And other dependencies

### 3. Environment Configuration

Create your `.env` file:

```bash
cp .env.example .env
```

The `.env` file should contain:
```env
VITE_API_BASE_URL=http://localhost:5555
VITE_ML_API_URL=http://localhost:8000
```

**Note:** If your backend is running on different ports, update these URLs accordingly.

### 4. Start Backend Services

Before running the frontend, ensure both backend services are running:

**Terminal 1 - Backend API:**
```bash
cd backend
source venv/bin/activate  # or: venv\Scripts\activate on Windows
python run.py
```

**Terminal 2 - ML API:**
```bash
cd api
source venv/bin/activate
python api.py
```

Verify they're running:
- Backend: http://localhost:5555/api/movies (should return JSON)
- ML API: http://localhost:8000 (should show "ML API is running")

### 5. Start Frontend

**Terminal 3 - Frontend:**
```bash
cd frontend
npm run dev
```

You should see:
```
VITE v6.3.5  ready in X ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

Open http://localhost:5173 in your browser.

## First Run

### Creating an Account

1. You'll be redirected to the login page
2. Click "Sign up" to create an account
3. Fill in:
   - Username: Any username
   - Email: Any valid email
   - Password: Minimum 6 characters
4. Click "Sign Up"
5. You'll be automatically logged in and redirected to the home page

### Testing Recommendations

1. **Browse movies** in the "Available Movies" section
2. **Select movies** by clicking the + button on cards you like
3. Selected movies appear in "Selected Movies" section
4. Once you have 2-3 movies selected, scroll to "Recommendations"
5. Click "Get Recommendations" button
6. AI will recommend similar movies based on your selection!

### Switching ML Models

- Click the dropdown in the top-left (shows "Ease" by default)
- Select different models: ItemKNN, NeuralMF, or DeepFM
- Get new recommendations to see how different models work

## Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Troubleshooting

### "Cannot connect to backend"

**Problem:** Frontend can't reach the API

**Solutions:**
1. Check backend is running: `curl http://localhost:5555/api/movies`
2. Check .env file has correct URLs
3. Clear browser cache and reload
4. Check browser console for CORS errors

### "Movies not loading"

**Problem:** API returns empty or errors

**Solutions:**
1. Check backend database is initialized:
   ```bash
   cd backend
   python initialize_ml100k_db.py
   ```
2. Check backend logs for errors
3. Verify API endpoint: `http://localhost:5555/api/movies`

### "Login not working"

**Problem:** Can't authenticate

**Solutions:**
1. Check backend is running on port 5555
2. Clear localStorage: Open DevTools > Application > Local Storage > Clear All
3. Try creating a new account
4. Check backend logs for auth errors

### "Recommendations not working"

**Problem:** ML recommendations fail

**Solutions:**
1. Check ML API is running: `curl http://localhost:8000`
2. Ensure ML models are trained:
   ```bash
   cd api
   python fit_offline.py --model EASE --save_dir recommend/ckpt
   ```
3. Select at least 1 movie before requesting recommendations
4. Check browser console for errors

### Port already in use

**Problem:** Port 5173 is already taken

**Solution:** Kill the process or change the port in `vite.config.js`:
```javascript
export default defineConfig({
  server: {
    port: 3000,  // Change to any available port
  },
  // ...
})
```

### Dependencies won't install

**Problem:** npm install fails

**Solutions:**
1. Delete `node_modules` and `package-lock.json`:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```
2. Clear npm cache:
   ```bash
   npm cache clean --force
   npm install
   ```
3. Use different package manager:
   ```bash
   yarn install
   # or
   pnpm install
   ```

## Development Tips

### Hot Module Replacement (HMR)

Vite provides instant HMR - changes to your code will reflect immediately without full reload.

### React DevTools

Install React DevTools extension for Chrome/Firefox to inspect:
- Component tree
- Props and state
- Context values (AuthContext, MovieContext)

### API Debugging

Check Network tab in browser DevTools to see:
- API requests and responses
- Status codes
- Request headers (including JWT token)

### State Management

- **AuthContext**: Check login state, user info
- **MovieContext**: Check movies, selections, recommendations

## Project Architecture

```
Frontend (React)
│
├── Routing (React Router)
│   ├── Public: /login, /register
│   └── Protected: /, /movie/:id, /search
│
├── State Management
│   ├── AuthContext (JWT, user)
│   └── MovieContext (movies, selections, recommendations)
│
├── API Services (Axios)
│   ├── authService (login, register)
│   ├── movieService (movies, search, details)
│   └── recommendService (ML recommendations)
│
└── UI Components
    ├── Navigation
    ├── FeaturedCarousel
    ├── AvailableMovies
    ├── SelectedMovies
    └── RecommendedSection
```

## Performance Tips

- Use Chrome DevTools Lighthouse for performance audit
- Check Network tab for slow API calls
- Movie posters are lazy-loaded for better performance
- Horizontal scroll sections use CSS optimization

## Next Steps

After setup:
1. ✅ Create an account
2. ✅ Browse and select movies
3. ✅ Get your first recommendations
4. ✅ Try different ML models
5. ✅ Search for specific movies
6. ✅ View movie details

## Support

If you encounter issues:
1. Check this troubleshooting guide
2. Review browser console for errors
3. Check backend logs for API errors
4. Verify all services are running on correct ports

## Additional Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [Backend API Documentation](../docs/API_REFERENCE.md)
