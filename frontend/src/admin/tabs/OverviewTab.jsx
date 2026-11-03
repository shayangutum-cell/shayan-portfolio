import React from 'react';
import { 
  Users, 
  Download, 
  MessageSquare, 
  Briefcase, 
  Cpu, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  ArrowUpRight, 
  Activity, 
  ShieldCheck,
  Eye,
  Mail,
  FileText
} from 'lucide-react';

export default function OverviewTab({ stats, onNavigateTab }) {
  const overview = stats?.overview || {
    total_visits: 0,
    visits_24h: 0,
    visits_7d: 0,
    unique_visitors: 0,
    cv_downloads: 0,
    total_messages: 0,
    unread_messages: 0,
    total_projects: 0,
    featured_projects: 0,
    total_skills: 0,
    total_services: 0,
    server_health: "online",
  };

  const recentMessages = stats?.recent_messages || [];
  const recentVisitors = stats?.recent_visitors || [];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Top Banner / System Health */}
      <div className="rounded-2xl bg-gradient-to-r from-blue-950/40 via-indigo-950/30 to-cyan-950/40 p-6 border border-blue-500/20 backdrop-blur-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs uppercase font-bold tracking-widest text-emerald-400">
              Live Monitoring Active
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Client-Side Website Telemetry & Overview
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Real-time insights on your visitors, inquiries, CV downloads, and content status.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => onNavigateTab('profile-cv')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs sm:text-sm shadow-lg shadow-blue-600/30 transition-all active:scale-95"
          >
            <Download className="w-4 h-4" />
            <span>Manage CV & Profile</span>
          </button>
          <button
            onClick={() => onNavigateTab('inquiries')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs sm:text-sm border border-slate-700 transition-all active:scale-95"
          >
            <MessageSquare className="w-4 h-4 text-cyan-400" />
            <span>Inbox ({overview.unread_messages} unread)</span>
          </button>
        </div>
      </div>

      {/* Primary Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Metric 1: Total Visitors */}
        <div className="glass-card rounded-2xl p-5 border border-blue-500/15 relative overflow-hidden group hover:border-blue-500/40 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Total Visitors
            </span>
            <div className="w-9 h-9 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white mb-1">
            {overview.total_visits}
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="text-emerald-400 font-medium flex items-center">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5" />
              {overview.visits_24h} in 24h
            </span>
            <span>&bull;</span>
            <span>{overview.unique_visitors} unique IPs</span>
          </div>
        </div>

        {/* Metric 2: CV Downloads */}
        <div className="glass-card rounded-2xl p-5 border border-cyan-500/15 relative overflow-hidden group hover:border-cyan-500/40 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              CV Downloads
            </span>
            <div className="w-9 h-9 rounded-xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center">
              <Download className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white mb-1">
            {overview.cv_downloads}
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <CheckCircle className="w-3.5 h-3.5 text-cyan-400" />
            <span>Clients downloaded your resume</span>
          </div>
        </div>

        {/* Metric 3: Client Inquiries */}
        <div className="glass-card rounded-2xl p-5 border border-indigo-500/15 relative overflow-hidden group hover:border-indigo-500/40 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Client Inquiries
            </span>
            <div className="w-9 h-9 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white mb-1 flex items-center gap-2">
            <span>{overview.total_messages}</span>
            {overview.unread_messages > 0 && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 border border-red-500/30">
                {overview.unread_messages} New
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Mail className="w-3.5 h-3.5 text-indigo-400" />
            <span>{overview.messages_24h} received today</span>
          </div>
        </div>

        {/* Metric 4: Portfolio Content */}
        <div className="glass-card rounded-2xl p-5 border border-purple-500/15 relative overflow-hidden group hover:border-purple-500/40 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Live Showcase
            </span>
            <div className="w-9 h-9 rounded-xl bg-purple-500/15 text-purple-400 flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white mb-1">
            {overview.total_projects}
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="text-purple-300 font-medium">
              {overview.total_skills} Skills
            </span>
            <span>&bull;</span>
            <span>{overview.total_services} Services</span>
          </div>
        </div>

      </div>

      {/* Two Columns: Recent Client Inquiries & Live Visitor Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Recent Client Messages */}
        <div className="lg:col-span-7 glass-panel rounded-2xl p-6 border border-slate-800">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <MessageSquare className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-white">Recent Client Inquiries</h3>
            </div>
            <button
              onClick={() => onNavigateTab('inquiries')}
              className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {recentMessages.length === 0 ? (
            <div className="py-10 text-center text-slate-400 text-sm">
              <p>No messages received yet. Client inquiries from your contact form will appear here!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentMessages.map((msg) => (
                <div
                  key={msg.id}
                  onClick={() => onNavigateTab('inquiries')}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    !msg.is_read
                      ? 'bg-blue-950/20 border-blue-500/30 hover:border-blue-500/50'
                      : 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white text-sm">{msg.name}</span>
                      {!msg.is_read && (
                        <span className="w-2 h-2 rounded-full bg-blue-400" title="Unread" />
                      )}
                    </div>
                    <span className="text-[11px] text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {msg.created_at}
                    </span>
                  </div>
                  <p className="text-xs text-blue-400 font-medium mb-1">{msg.subject}</p>
                  <p className="text-xs text-slate-400 line-clamp-1">{msg.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Live Visitor Activity Stream */}
        <div className="lg:col-span-5 glass-panel rounded-2xl p-6 border border-slate-800">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
                <Activity className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-white">Live Visitor Activity</h3>
            </div>
            <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
              Tracking Active
            </span>
          </div>

          {recentVisitors.length === 0 ? (
            <div className="py-10 text-center text-slate-400 text-sm">
              <p>Visitor traffic logs will show here as users browse your portfolio.</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {recentVisitors.map((vis) => (
                <div
                  key={vis.id}
                  className="p-3 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-2 h-2 rounded-full bg-cyan-400" />
                    <div>
                      <p className="text-slate-300 font-medium font-mono text-[11px]">
                        {vis.ip_address}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Viewed <span className="text-cyan-400">{vis.page_path}</span>
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] text-slate-500">
                    {vis.created_at.split(' ')[1] || vis.created_at}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}

