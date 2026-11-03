import React, { useState } from 'react';
import { Lock, User, ArrowLeft, Shield, AlertCircle, Eye, EyeOff, Loader2, Sparkles } from 'lucide-react';
import { adminLogin } from '../services/api';
import BrandLogo from '../components/BrandLogo';

export default function AdminLogin({ onLoginSuccess, onBackToSite }) {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const result = await adminLogin(username, password);
      setLoading(false);

      if (result.success) {
        // Save session in localStorage
        localStorage.setItem('shayan_admin_auth', JSON.stringify({
          token: result.token,
          user: result.user,
          loggedInAt: new Date().toISOString(),
        }));
        onLoginSuccess(result.user);
      } else {
        setError(result.message || "Invalid credentials. Please verify your username and password.");
      }
    } catch (err) {
      setLoading(false);
      setError("An unexpected error occurred: " + err.message);
    }
  };

  const handleUseDefault = () => {
    setUsername('admin');
    setPassword('admin123');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#060B18] text-slate-100 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background glow orbs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="hero-orb w-[550px] h-[550px] top-10 left-10 bg-blue-600/20 blur-[150px]" />
        <div className="hero-orb w-[500px] h-[500px] bottom-10 right-10 bg-cyan-600/20 blur-[160px]" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Top return link */}
        <button
          onClick={onBackToSite}
          className="mb-6 flex items-center gap-2 text-slate-400 hover:text-white text-sm font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Portfolio Website</span>
        </button>

        {/* Card */}
        <div className="glass-panel rounded-3xl p-8 border border-blue-500/25 shadow-2xl shadow-blue-950/80 backdrop-blur-2xl">
          
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500/20 via-blue-600/30 to-indigo-600/20 border border-blue-500/30 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Shield className="w-8 h-8 text-cyan-400" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Admin Dashboard</h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              Sign in to manage and monitor your portfolio
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs sm:text-sm flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-red-200">Authentication Failed</p>
                <p className="mt-0.5">{error}</p>
                {(error.toLowerCase().includes('connect') || error.toLowerCase().includes('fetch')) && (
                  <div className="mt-2 p-2 rounded-lg bg-black/40 border border-red-500/20 font-mono text-[11px] text-cyan-300 select-all">
                    python backend/manage.py runserver
                  </div>
                )}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Username
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700/80 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 text-white text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  required
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-slate-900/80 border border-slate-700/80 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 text-white text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold text-sm shadow-xl shadow-blue-600/30 hover:shadow-blue-500/50 transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Sign In to Dashboard</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Credential Helper Pill (Visible only in local development) */}
          {import.meta.env.DEV && (
            <div className="mt-6 pt-5 border-t border-slate-800/80 text-center">
              <button
                type="button"
                onClick={handleUseDefault}
                className="inline-flex items-center gap-2 text-xs text-cyan-400 hover:text-cyan-300 bg-cyan-950/40 hover:bg-cyan-900/50 px-3.5 py-1.5 rounded-full border border-cyan-800/40 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>[Dev Mode] Fill Default Credentials</span>
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

