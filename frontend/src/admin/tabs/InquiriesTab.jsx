import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, 
  Mail, 
  Trash2, 
  CheckCircle, 
  Clock, 
  Search, 
  Filter, 
  ExternalLink, 
  AlertCircle,
  Loader2,
  RefreshCw,
  Eye,
  EyeOff
} from 'lucide-react';
import { fetchContactMessages, updateContactMessage, deleteContactMessage } from '../../services/api';

export default function InquiriesTab() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // 'all', 'unread', 'read'
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [actionFeedback, setActionFeedback] = useState(null);

  const loadMessages = async () => {
    setLoading(true);
    let isReadParam = null;
    if (filter === 'unread') isReadParam = false;
    if (filter === 'read') isReadParam = true;

    const res = await fetchContactMessages(isReadParam);
    setLoading(false);
    if (res.data) {
      setMessages(res.data);
      if (selectedMessage) {
        const updated = res.data.find(m => m.id === selectedMessage.id);
        if (updated) setSelectedMessage(updated);
      }
    }
  };

  useEffect(() => {
    loadMessages();
  }, [filter]);

  const handleToggleRead = async (msg) => {
    const updatedStatus = !msg.is_read;
    const res = await updateContactMessage(msg.id, { is_read: updatedStatus });
    if (res.success) {
      setMessages(prev => prev.map(m => m.id === msg.id ? { ...m, is_read: updatedStatus } : m));
      if (selectedMessage?.id === msg.id) {
        setSelectedMessage(prev => ({ ...prev, is_read: updatedStatus }));
      }
      setActionFeedback({
        type: 'success',
        text: `Message marked as ${updatedStatus ? 'read' : 'unread'}.`
      });
      setTimeout(() => setActionFeedback(null), 3000);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete inquiry from "${name}"?`)) return;
    const res = await deleteContactMessage(id);
    if (res.success) {
      setMessages(prev => prev.filter(m => m.id !== id));
      if (selectedMessage?.id === id) setSelectedMessage(null);
      setActionFeedback({ type: 'success', text: 'Message deleted successfully.' });
      setTimeout(() => setActionFeedback(null), 3000);
    }
  };

  // Filter messages by search term
  const filteredMessages = messages.filter(m => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return (
      m.name?.toLowerCase().includes(term) ||
      m.email?.toLowerCase().includes(term) ||
      m.subject?.toLowerCase().includes(term) ||
      m.message?.toLowerCase().includes(term)
    );
  });

  const unreadCount = messages.filter(m => !m.is_read).length;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>Client Inquiries & Message Center</span>
            {unreadCount > 0 && (
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                {unreadCount} Unread
              </span>
            )}
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Monitor, review, and reply to client messages submitted through the website's contact form.
          </p>
        </div>

        <button
          onClick={loadMessages}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-medium border border-slate-700 transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Inbox</span>
        </button>
      </div>

      {actionFeedback && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span>{actionFeedback.text}</span>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by client name, email, or message..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-xs sm:text-sm"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
              filter === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-800/80 text-slate-400 hover:text-white'
            }`}
          >
            All ({messages.length})
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
              filter === 'unread'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-800/80 text-slate-400 hover:text-white'
            }`}
          >
            Unread ({unreadCount})
          </button>
          <button
            onClick={() => setFilter('read')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
              filter === 'read'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-800/80 text-slate-400 hover:text-white'
            }`}
          >
            Read
          </button>
        </div>

      </div>

      {/* Messages Layout: Master-Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Messages List */}
        <div className={`lg:col-span-5 space-y-3 ${selectedMessage ? 'hidden lg:block' : 'block'}`}>
          {loading && messages.length === 0 ? (
            <div className="py-12 text-center text-slate-400 text-sm">
              <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-blue-400" />
              <span>Loading client inquiries...</span>
            </div>
          ) : filteredMessages.length === 0 ? (
            <div className="glass-panel rounded-2xl p-8 text-center text-slate-400 text-sm">
              <MessageSquare className="w-8 h-8 mx-auto mb-2 text-slate-500" />
              <p>No client inquiries found matching your filter.</p>
            </div>
          ) : (
            filteredMessages.map((msg) => {
              const isSelected = selectedMessage?.id === msg.id;
              return (
                <div
                  key={msg.id}
                  onClick={() => {
                    setSelectedMessage(msg);
                    if (!msg.is_read) handleToggleRead(msg);
                  }}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-blue-950/40 border-blue-500/50 shadow-lg shadow-blue-950/60'
                      : !msg.is_read
                      ? 'bg-blue-950/20 border-blue-500/30 hover:border-blue-500/50'
                      : 'bg-slate-900/50 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-sm">{msg.name}</span>
                      {!msg.is_read && (
                        <span className="w-2 h-2 rounded-full bg-cyan-400" title="Unread message" />
                      )}
                    </div>
                    <span className="text-[11px] text-slate-500 flex items-center gap-1 font-mono">
                      <Clock className="w-3 h-3" />
                      {msg.created_at ? msg.created_at.split('T')[0] : ''}
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-blue-300 mb-1 line-clamp-1">{msg.subject}</p>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{msg.message}</p>
                </div>
              );
            })
          )}
        </div>

        {/* Right Column: Selected Message Detail */}
        <div className={`lg:col-span-7 ${!selectedMessage ? 'hidden lg:block' : 'block'}`}>
          {selectedMessage ? (
            <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-blue-500/20 space-y-6 animate-in fade-in duration-200">
              
              {/* Back button for mobile */}
              <div className="lg:hidden pb-2 border-b border-slate-800">
                <button
                  onClick={() => setSelectedMessage(null)}
                  className="text-xs text-blue-400 font-semibold"
                >
                  &larr; Back to all messages
                </button>
              </div>

              {/* Message Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-800">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    {selectedMessage.subject}
                  </h3>
                  <div className="text-xs text-slate-400 space-y-0.5">
                    <p>
                      From: <span className="text-white font-medium">{selectedMessage.name}</span> &lt;{selectedMessage.email}&gt;
                    </p>
                    <p>
                      Date: <span className="font-mono">{selectedMessage.created_at}</span>
                    </p>
                    {selectedMessage.ip_address && (
                      <p>
                        Client IP: <span className="font-mono text-cyan-400">{selectedMessage.ip_address}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleRead(selectedMessage)}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
                    title={selectedMessage.is_read ? 'Mark as Unread' : 'Mark as Read'}
                  >
                    {selectedMessage.is_read ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => handleDelete(selectedMessage.id, selectedMessage.name)}
                    className="p-2 rounded-xl bg-red-950/40 hover:bg-red-900/50 text-red-400 border border-red-900/40 transition-colors"
                    title="Delete Message"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Full Message Body */}
              <div className="bg-slate-900/60 rounded-xl p-5 border border-slate-800/80">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                  Client Message
                </p>
                <div className="text-slate-200 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                  {selectedMessage.message}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(selectedMessage.subject)}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-blue-600/30 transition-all active:scale-95"
                >
                  <Mail className="w-4 h-4" />
                  <span>Reply via Email ({selectedMessage.email})</span>
                </a>
              </div>

            </div>
          ) : (
            <div className="glass-panel rounded-2xl p-12 text-center text-slate-400 border border-slate-800/80 h-full flex flex-col items-center justify-center">
              <Mail className="w-12 h-12 text-slate-600 mb-3" />
              <h4 className="text-base font-semibold text-slate-300 mb-1">No Message Selected</h4>
              <p className="text-xs text-slate-500 max-w-sm">
                Select a client inquiry from the list on the left to read full details and reply.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}

