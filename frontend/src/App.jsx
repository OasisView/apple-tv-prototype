import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { MovieProvider } from './context/MovieContext';
import { Navigation } from './components/Navigation';
import HomePage from './pages/HomePage';
import ShowsPage from './pages/ShowsPage';
import SportsPage from './pages/SportsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import MovieDetailPage from './pages/MovieDetailPage';
import SearchPage from './pages/SearchPage';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <AuthProvider>
      <MovieProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-black">
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* Protected Routes */}
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <>
                      <Navigation />
                      <main className="pt-20">
                        <HomePage />
                      </main>
                    </>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/shows"
                element={
                  <ProtectedRoute>
                    <>
                      <Navigation />
                      <main className="pt-20">
                        <ShowsPage />
                      </main>
                    </>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/sports"
                element={
                  <ProtectedRoute>
                    <>
                      <Navigation />
                      <main className="pt-20">
                        <SportsPage />
                      </main>
                    </>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/movie/:id"
                element={
                  <ProtectedRoute>
                    <>
                      <Navigation />
                      <main className="pt-20">
                        <MovieDetailPage />
                      </main>
                    </>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/search"
                element={
                  <ProtectedRoute>
                    <>
                      <Navigation />
                      <main className="pt-20">
                        <SearchPage />
                      </main>
                    </>
                  </ProtectedRoute>
                }
              />

              {/* Catch all - redirect to home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </BrowserRouter>
      </MovieProvider>
    </AuthProvider>
  );
}
