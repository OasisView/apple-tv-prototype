import { Search, Tv, ChevronDown, LogOut, User } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useMovies } from '../context/MovieContext';
import { useAuth } from '../context/AuthContext';
import { ML_MODELS } from '../config/api';

export function Navigation() {
  const { selectedModel, setSelectedModel } = useMovies();
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const models = [
    { value: ML_MODELS.EASE, label: 'Ease' },
    { value: ML_MODELS.ITEM_KNN, label: 'ItemKNN' },
  ];

  const currentModelLabel = models.find(m => m.value === selectedModel)?.label || 'Ease';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-[1800px] mx-auto px-12 py-6 flex items-center justify-between">
        {/* Logo and Dropdown - Stacked */}
        <div className="flex flex-col gap-3 min-w-[140px]">
          <Link to="/" className="flex items-center gap-2">
            <Tv className="w-8 h-8 text-white" />
            <span className="text-xl font-semibold text-white">MovieRec</span>
          </Link>

          {/* Recommendation Mode Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/15 rounded-lg transition-colors text-white text-sm font-medium w-full"
            >
              {currentModelLabel}
              <ChevronDown className="w-4 h-4 ml-auto" />
            </button>

            {isDropdownOpen && (
              <>
                <div
                  className="fixed inset-0"
                  onClick={() => setIsDropdownOpen(false)}
                />
                <div className="absolute top-full mt-2 w-full min-w-[120px] bg-zinc-900/95 backdrop-blur-xl rounded-lg border border-white/10 overflow-hidden shadow-xl">
                  {models.map((model) => (
                    <button
                      key={model.value}
                      onClick={() => {
                        setSelectedModel(model.value);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full px-4 py-2.5 text-left text-sm transition-colors ${
                        selectedModel === model.value
                          ? 'bg-white/20 text-white font-medium'
                          : 'text-white/70 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {model.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Menu Items - Centered */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-12">
          <Link
            to="/"
            className={`transition-colors text-xl ${
              location.pathname === '/'
                ? 'text-white font-medium'
                : 'text-white/70 hover:text-white'
            }`}
          >
            Movies
          </Link>
          <Link
            to="/shows"
            className={`transition-colors text-xl ${
              location.pathname === '/shows'
                ? 'text-white font-medium'
                : 'text-white/70 hover:text-white'
            }`}
          >
            TV Shows
          </Link>
          <Link
            to="/sports"
            className={`transition-colors text-xl ${
              location.pathname === '/sports'
                ? 'text-white font-medium'
                : 'text-white/70 hover:text-white'
            }`}
          >
            Sports
          </Link>
        </div>

        {/* Search and Avatar */}
        <div className="flex items-center gap-6">
          <Link to="/search" className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <Search className="w-5 h-5 text-white" />
          </Link>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold hover:scale-105 transition-transform"
            >
              {user?.username ? user.username[0].toUpperCase() : 'U'}
            </button>

            {isUserMenuOpen && (
              <>
                <div
                  className="fixed inset-0"
                  onClick={() => setIsUserMenuOpen(false)}
                />
                <div className="absolute top-full right-0 mt-2 w-48 bg-zinc-900/95 backdrop-blur-xl rounded-lg border border-white/10 overflow-hidden shadow-xl">
                  {user && (
                    <div className="px-4 py-3 border-b border-white/10">
                      <div className="text-sm text-white font-medium">{user.username}</div>
                      <div className="text-xs text-white/50">{user.email}</div>
                    </div>
                  )}
                  <button
                    onClick={logout}
                    className="w-full px-4 py-2.5 text-left text-sm text-white/70 hover:bg-white/10 hover:text-white transition-colors flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
