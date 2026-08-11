import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, CheckCircle2, ShieldCheck, Zap, ArrowLeft, LogOut } from 'lucide-react';
import NovaLogo from '../components/NovaLogo';

export const DashboardPage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen w-full bg-[#07040d] text-gray-100 flex flex-col justify-between p-6 sm:p-10 selection:bg-purple-500 selection:text-white">
      {/* Background Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-purple-600/15 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-pink-600/15 rounded-full blur-[160px] pointer-events-none"></div>

      {/* Header */}
      <header className="relative z-10 max-w-6xl w-full mx-auto flex items-center justify-between py-4 border-b border-purple-500/20">
        <NovaLogo />
        <div className="flex items-center gap-4">
          <Link 
            to="/signup" 
            className="px-4 py-2 rounded-xl text-xs font-semibold text-purple-200 bg-purple-900/40 border border-purple-500/30 hover:bg-purple-800/50 transition-all flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Sign Up Page
          </Link>
          <button 
            onClick={() => navigate('/login')} 
            className="p-2 rounded-xl text-purple-300 hover:text-white hover:bg-purple-900/30 transition-colors"
            title="Log Out"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-4xl w-full mx-auto my-12 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-950/60 border border-purple-500/40 text-purple-300 text-xs font-medium mb-6 backdrop-blur-md shadow-[0_0_15px_rgba(168,85,247,0.3)]">
          <Sparkles className="w-4 h-4 text-pink-400" />
          <span>Account Created Successfully</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold font-outfit text-white tracking-tight mb-6 leading-tight">
          Welcome to <span className="text-gradient-purple-pink">Nova Platform</span>
        </h1>

        <p className="text-lg text-purple-200/70 max-w-2xl mx-auto mb-10 leading-relaxed">
          Your React Router DOM setup is complete! You can now easily expand this codebase into multiple pages, dashboards, or web apps.
        </p>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left mb-10">
          <div className="nova-glass-card p-6 rounded-2xl border border-purple-500/20">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-pink-400 mb-4">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">3-Field Sign Up UI</h3>
            <p className="text-xs text-purple-200/60 leading-relaxed">
              Designed with Full Name, Email, and Password with show/hide eye toggle matching your exact screenshot aesthetic.
            </p>
          </div>

          <div className="nova-glass-card p-6 rounded-2xl border border-purple-500/20">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400 mb-4">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Tailwind CSS v4</h3>
            <p className="text-xs text-purple-200/60 leading-relaxed">
              Powered by Tailwind CSS v4, custom glowing glassmorphism tokens, and responsive utility classes.
            </p>
          </div>

          <div className="nova-glass-card p-6 rounded-2xl border border-purple-500/20">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-blue-400 mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">React Router DOM</h3>
            <p className="text-xs text-purple-200/60 leading-relaxed">
              Fully set up routes for `/signup`, `/login`, `/dashboard`, and legal pages for smooth client navigation.
            </p>
          </div>
        </div>

        <Link
          to="/signup"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-white font-semibold text-sm text-gradient-btn shadow-lg hover:shadow-purple-500/50 transition-all"
        >
          <span>View Sign Up Design Again</span>
        </Link>
      </main>

      {/* Footer */}
      <footer className="relative z-10 max-w-6xl w-full mx-auto text-center py-4 border-t border-purple-500/20 text-xs text-purple-300/40">
        © {new Date().getFullYear()} Nova Platform. Designed with React + Tailwind CSS v4.
      </footer>
    </div>
  );
};

export default DashboardPage;
