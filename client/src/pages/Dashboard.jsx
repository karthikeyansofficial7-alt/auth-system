import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { 
  LogOut, 
  ShieldCheck, 
  User, 
  Mail, 
  Calendar, 
  Database, 
  KeyRound,
  CheckCircle,
  ExternalLink
} from 'lucide-react';

export default function Dashboard() {
  const { user, token, logout } = useAuth();

  // Safeguard: although protected by route interception, load state safely
  if (!user) return null;

  // Mask token to display in a secure way in the portfolio UI
  const maskedToken = token 
    ? `${token.substring(0, 12)}••••••••••••••••••••••••••••••••••••${token.substring(token.length - 12)}` 
    : 'No Token Loaded';

  return (
    <div className="flex-1 flex flex-col max-w-5xl w-full mx-auto px-6 py-12 animate-slide-up">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-200 dark:border-slate-800 pb-8 mb-10">
        <div>
          <div className="flex items-center gap-2 text-emerald-500 font-bold text-xs tracking-wider uppercase mb-1">
            <ShieldCheck size={16} />
            <span>Secure Authenticated Session</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 m-0 leading-tight">
            Hello, {user.name}!
          </h1>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-2">
            Welcome to your secure portfolio dashboard dashboard workspace.
          </p>
        </div>

        <Button
          variant="secondary"
          onClick={logout}
          icon={LogOut}
          className="self-start md:self-center"
        >
          Sign Out
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Profile Information Cards */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          {/* Main User Card */}
          <div className="glass border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-lg dark:shadow-2xl dark:shadow-slate-950/20 glow-primary relative overflow-hidden">
            <div className="absolute top-0 right-0 w-36 h-36 bg-brand-500/10 dark:bg-brand-500/5 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />
            
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-6 flex items-center gap-2">
              <User size={18} className="text-brand-500" />
              Profile Details
            </h2>

            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-900/50">
                <div className="w-10 h-10 rounded-xl bg-brand-600/10 dark:bg-brand-500/10 flex items-center justify-center text-brand-600 dark:text-brand-450 shrink-0">
                  <User size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 tracking-wider uppercase">Full Name</p>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-250 truncate mt-0.5">{user.name}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-900/50">
                <div className="w-10 h-10 rounded-xl bg-brand-600/10 dark:bg-brand-500/10 flex items-center justify-center text-brand-600 dark:text-brand-450 shrink-0">
                  <Mail size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 tracking-wider uppercase">Email Address</p>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-250 truncate mt-0.5">{user.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-900/50">
                  <div className="w-10 h-10 rounded-xl bg-brand-600/10 dark:bg-brand-500/10 flex items-center justify-center text-brand-600 dark:text-brand-450 shrink-0">
                    <Calendar size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 tracking-wider uppercase">User ID</p>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate mt-0.5">{user.id}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-900/50">
                  <div className="w-10 h-10 rounded-xl bg-brand-600/10 dark:bg-brand-500/10 flex items-center justify-center text-brand-600 dark:text-brand-450 shrink-0">
                    <Database size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 tracking-wider uppercase">Engine Connection</p>
                    <span className="text-xs font-bold text-brand-600 dark:text-brand-400 mt-0.5 inline-block truncate">
                      {user.dbType || 'Hybrid Database Engine'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* JWT Security Telemetry Card */}
          <div className="glass border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-lg dark:shadow-2xl dark:shadow-slate-950/20">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-6 flex items-center gap-2">
              <KeyRound size={18} className="text-brand-500" />
              Session Telemetry
            </h2>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5 p-4 rounded-2xl border border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/40 font-mono text-xs">
                <span className="font-bold text-slate-450 dark:text-slate-500 text-[10px] tracking-wider uppercase mb-1">active json web token (jwt)</span>
                <span className="text-slate-700 dark:text-slate-300 break-all select-all font-semibold leading-relaxed leading-5">
                  {maskedToken}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-2">
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-semibold">
                  <CheckCircle size={14} className="text-emerald-500" />
                  <span>256-Bit Encrypted Signature</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-semibold">
                  <CheckCircle size={14} className="text-emerald-500" />
                  <span>Stored in client localStorage</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-semibold">
                  <CheckCircle size={14} className="text-emerald-500" />
                  <span>Auto-expiry sets at 24 hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Showcase Portfolio Sidebar Card */}
        <div className="flex flex-col">
          <div className="glass border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-lg dark:shadow-2xl dark:shadow-slate-950/20 bg-brand-50/10 dark:bg-brand-950/5">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-50 mb-4">
              Student Portfolio Summary
            </h2>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 leading-relaxed">
              This system serves as a production-grade authentication template for a BCA degree graduation showcase. It demonstrates full-stack software development skills.
            </p>

            <div className="border-t border-slate-100 dark:border-slate-900 my-6" />

            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 tracking-wider uppercase mb-3">Implemented Competencies</h3>
            
            <ul className="flex flex-col gap-3 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                <span>Modern React 19 State Management</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                <span>Responsive Design with Tailwind CSS v4</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                <span>Secure Hashing with bcryptjs</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                <span>JWT Authentication & Guarded Routes</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                <span>Mongoose ORM / local JSON dual-driver</span>
              </li>
            </ul>

            <div className="border-t border-slate-100 dark:border-slate-900 my-6" />

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors"
            >
              <span>Explore GitHub Repository</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
