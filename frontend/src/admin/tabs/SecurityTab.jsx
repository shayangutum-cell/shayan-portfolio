import React, { useState } from 'react';
import { 
  Shield, 
  Key, 
  Lock, 
  CheckCircle, 
  AlertCircle, 
  Loader2, 
  ExternalLink,
  Server,
  Database
} from 'lucide-react';
import { adminChangePassword } from '../../services/api';

export default function SecurityTab({ adminUser }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setFeedback(null);

    if (newPassword.length < 6) {
      setFeedback({ type: 'error', message: 'New password must be at least 6 characters.' });
      return;
    }

    if (newPassword !== confirmPassword) {
      setFeedback({ type: 'error', message: 'New passwords do not match.' });
      return;
    }

    setLoading(true);
    try {
      const username = adminUser?.username || 'admin';
      const res = await adminChangePassword(username, currentPassword, newPassword);
      setLoading(false);

      if (res.success) {
        setFeedback({ type: 'success', message: res.message || 'Password changed successfully!' });
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        setFeedback({ type: 'error', message: res.message || 'Failed to change password.' });
      }
    } catch (err) {
      setLoading(false);
      setFeedback({ type: 'error', message: err.message });
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="pb-6 border-b border-slate-800">
        <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          <span>Security & System Administration</span>
        </h2>
        <p className="text-slate-400 text-xs sm:text-sm mt-1">
          Manage your administrator password, view database status, and access the Django Admin backend.
        </p>
      </div>

      {feedback && (
        <div className={`p-4 rounded-xl border text-sm flex items-start gap-3 ${
          feedback.type === 'success' 
            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' 
            : 'bg-red-500/10 border-red-500/30 text-red-300'
        }`}>
          {feedback.type === 'success' ? (
            <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          )}
          <div>
            <p className="font-semibold">{feedback.type === 'success' ? 'Success' : 'Error'}</p>
            <p className="mt-0.5 text-xs sm:text-sm">{feedback.message}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Change Password Form */}
        <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 border border-blue-500/20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center">
              <Key className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Update Administrator Password</h3>
              <p className="text-xs text-slate-400">
                Logged in as <span className="text-white font-semibold">{adminUser?.username || 'admin'}</span>
              </p>
            </div>
          </div>

          <form onSubmit={handleChangePassword} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                Current Password
              </label>
              <input
                type="password"
                required
                placeholder="Enter current password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                New Password (minimum 6 characters)
              </label>
              <input
                type="password"
                required
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                Confirm New Password
              </label>
              <input
                type="password"
                required
                placeholder="Re-enter new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-blue-600/30 transition-all active:scale-95 disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
                <span>Save New Password</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right: Django Admin Portal Link & System Info */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="glass-panel rounded-2xl p-6 border border-slate-800">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
                <Server className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-white">Django REST API Backend</h3>
            </div>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Your backend runs on Python Django REST Framework with automatic CORS handling, SQLite/PostgreSQL persistence, and media asset storage.
            </p>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1.5 border-b border-slate-800">
                <span className="text-slate-500">API Host:</span>
                <span className="font-mono text-slate-300">http://127.0.0.1:8000/api</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-800">
                <span className="text-slate-500">Database:</span>
                <span className="font-mono text-emerald-400">Connected & Synced</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-500">Media Uploads:</span>
                <span className="font-mono text-slate-300">backend/media/</span>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6 border border-slate-800">
            <h3 className="text-base font-bold text-white mb-2">Django Built-in Admin</h3>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Prefer the classic Django administration interface? You can access it anytime using the same superuser credentials.
            </p>
            <a
              href="http://127.0.0.1:8000/admin/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
            >
              <ExternalLink className="w-4 h-4 text-cyan-400" />
              <span>Open /admin/ in New Tab</span>
            </a>
          </div>

        </div>

      </div>

    </div>
  );
}

