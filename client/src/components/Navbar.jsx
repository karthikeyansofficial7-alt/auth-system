import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Sun, Moon, Database, LogOut, Menu, X, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from './Button';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sync theme changes to document Element classlist
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleLogoutClick = () => {
    logout();
    setMobileMenuOpen(false);
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 glass border-b border-slate-200/60 dark:border-slate-800/60 w-full transition-all duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo Brand */}
          <Link 
            to="/" 
            className="flex items-center gap-2.5 group focus:outline-none"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className="w-10 h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center transition-all duration-350 shadow-md shadow-brand-500/20 group-hover:scale-105 group-hover:rotate-3">
              <Lock size={18} strokeWidth={2.5} />
            </div>
            <span className="font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-slate-900 via-slate-800 to-brand-700 dark:from-white dark:via-slate-250 dark:to-brand-450 bg-clip-text text-transparent">
              VaultGuard
            </span>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-6">
            {/* Database Engine Badge indicator */}
            {user && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-500/5 border border-brand-500/10 text-[10px] font-bold text-brand-600 dark:text-brand-400">
                <Database size={12} className="shrink-0 animate-pulse" />
                <span>DB: {user.dbType?.split(' ')[0] || 'Local'}</span>
              </div>
            )}

            {/* Dark mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl border border-slate-200/50 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 transition-colors focus:outline-none"
              aria-label="Toggle visual theme"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            {/* Navigation links */}
            <div className="flex items-center gap-3">
              {user ? (
                <>
                  <Link to="/dashboard">
                    <Button variant="outline" className="px-4 py-2 h-10">
                      Dashboard
                    </Button>
                  </Link>
                  <Button variant="secondary" onClick={handleLogoutClick} icon={LogOut} className="px-4 py-2 h-10">
                    Sign Out
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/login">
                    <Button variant="outline" className="px-4 py-2 h-10">
                      Sign In
                    </Button>
                  </Link>
                  <Link to="/signup">
                    <Button variant="primary" className="px-4 py-2 h-10">
                      Get Started
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile responsive toggle */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-slate-200/50 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 text-slate-500 dark:text-slate-400 focus:outline-none"
              aria-label="Toggle visual theme"
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-slate-200/50 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 text-slate-600 dark:text-slate-400 focus:outline-none"
              aria-label="Open navigation drawer"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass border-t border-slate-200/50 dark:border-slate-800/50 p-5 flex flex-col gap-4 animate-slide-up">
          {user && (
            <div className="flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-brand-500/5 border border-brand-500/10 text-[10px] font-bold text-brand-600 dark:text-brand-400">
              <Database size={11} className="shrink-0" />
              <span>Database Engine: {user.dbType || 'Hybrid'}</span>
            </div>
          )}

          <div className="flex flex-col gap-2.5">
            {user ? (
              <>
                <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full justify-center">
                    Dashboard
                  </Button>
                </Link>
                <Button variant="secondary" onClick={handleLogoutClick} icon={LogOut} className="w-full justify-center">
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full justify-center">
                    Sign In
                  </Button>
                </Link>
                <Link to="/signup" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="primary" className="w-full justify-center">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
