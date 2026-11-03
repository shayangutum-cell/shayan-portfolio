import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  X, 
  Loader2, 
  AlertCircle, 
  CheckCircle, 
  Wrench, 
  Sparkles,
  Layers
} from 'lucide-react';
import { createService, updateService, deleteService, fetchServicesData } from '../../services/api';

const SERVICE_ICONS = ['layout', 'react', 'server', 'django', 'bot', 'globe', 'database', 'code'];

export default function ServicesTab({ servicesList = [], onServicesUpdated }) {
  const [services, setServices] = useState(servicesList);
  const [editingService, setEditingService] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const [serviceForm, setServiceForm] = useState({
    title: '',
    description: '',
    icon: 'layout',
    display_order: 1,
  });

  const refreshServices = async () => {
    const res = await fetchServicesData();
    if (res.data) {
      setServices(res.data);
      if (onServicesUpdated) onServicesUpdated(res.data);
    }
  };

  const handleStartCreate = () => {
    setServiceForm({
      title: '',
      description: '',
      icon: 'layout',
      display_order: services.length + 1,
    });
    setEditingService(null);
    setIsCreating(true);
    setFeedback(null);
  };

  const handleStartEdit = (service) => {
    setServiceForm({
      id: service.id,
      title: service.title || '',
      description: service.description || '',
      icon: service.icon || 'layout',
      display_order: service.display_order || 1,
    });
    setIsCreating(false);
    setEditingService(service);
    setFeedback(null);
  };

  const handleCancelForm = () => {
    setIsCreating(false);
    setEditingService(null);
  };

  const handleSaveService = async (e) => {
    e.preventDefault();
    if (!serviceForm.title.trim()) {
      setFeedback({ type: 'error', message: 'Service title is required.' });
      return;
    }

    setLoading(true);
    setFeedback(null);

    try {
      if (editingService) {
        const res = await updateService(editingService.id, serviceForm);
        setLoading(false);
        if (res.success) {
          setFeedback({ type: 'success', message: `Service "${serviceForm.title}" updated successfully!` });
          handleCancelForm();
          await refreshServices();
        } else {
          setFeedback({ type: 'error', message: 'Failed to update service.' });
        }
      } else {
        const res = await createService(serviceForm);
        setLoading(false);
        if (res.success) {
          setFeedback({ type: 'success', message: `Service "${serviceForm.title}" created successfully!` });
          handleCancelForm();
          await refreshServices();
        } else {
          setFeedback({ type: 'error', message: 'Failed to create service.' });
        }
      }
    } catch (err) {
      setLoading(false);
      setFeedback({ type: 'error', message: err.message });
    }
  };

  const handleDeleteService = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) return;
    setLoading(true);
    try {
      const res = await deleteService(id);
      setLoading(false);
      if (res.success) {
        setFeedback({ type: 'success', message: `Service "${title}" deleted.` });
        await refreshServices();
      } else {
        setFeedback({ type: 'error', message: 'Failed to delete service.' });
      }
    } catch (err) {
      setLoading(false);
      setFeedback({ type: 'error', message: err.message });
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>Services & Offerings Control</span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Manage the service offerings (Frontend, React, Backend, Django, AI Integration, Website Development).
          </p>
        </div>

        {!isCreating && !editingService && (
          <button
            onClick={handleStartCreate}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-blue-600/30 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Service</span>
          </button>
        )}
      </div>

      {/* Feedback Banner */}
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

      {/* Add / Edit Form Modal */}
      {(isCreating || editingService) && (
        <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-blue-500/30 shadow-2xl animate-in slide-in-from-top-3 duration-200">
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-400" />
              <span>{editingService ? `Edit Service: ${editingService.title}` : 'Add New Service'}</span>
            </h3>
            <button
              onClick={handleCancelForm}
              className="p-1 rounded-lg text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSaveService} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              
              {/* Title */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Service Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Full-Stack Development"
                  value={serviceForm.title}
                  onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm"
                />
              </div>

              {/* Display Order */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Display Order
                </label>
                <input
                  type="number"
                  min="1"
                  value={serviceForm.display_order}
                  onChange={(e) => setServiceForm({ ...serviceForm, display_order: parseInt(e.target.value) || 1 })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm"
                />
              </div>

            </div>

            {/* Icon Identifier */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                Icon Identifier
              </label>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {SERVICE_ICONS.map((iconKey) => (
                  <button
                    key={iconKey}
                    type="button"
                    onClick={() => setServiceForm({ ...serviceForm, icon: iconKey })}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                      serviceForm.icon === iconKey
                        ? 'bg-blue-600/30 border-blue-400 text-blue-300 shadow-md shadow-blue-500/20'
                        : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                    }`}
                  >
                    {iconKey}
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                Service Description
              </label>
              <textarea
                rows={3}
                required
                placeholder="What client challenges does this service solve?"
                value={serviceForm.description}
                onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm leading-relaxed"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={handleCancelForm}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs sm:text-sm font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 px-6 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-blue-600/30 transition-all active:scale-95 disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                <span>{editingService ? 'Update Service' : 'Create Service'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((srv, idx) => (
          <div
            key={srv.id || idx}
            className="glass-card rounded-2xl p-6 border border-slate-800/80 hover:border-blue-500/40 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-500">#{srv.display_order || idx + 1}</span>
                  <h4 className="text-base font-bold text-white">
                    {srv.title}
                  </h4>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleStartEdit(srv)}
                    className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-blue-600/30 text-slate-300 hover:text-blue-300 border border-slate-700/80 transition-colors"
                    title="Edit"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDeleteService(srv.id, srv.title)}
                    className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-red-600/30 text-slate-300 hover:text-red-300 border border-slate-700/80 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-400 mb-4 line-clamp-3 leading-relaxed">
                {srv.description}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-500">
              <span className="font-mono">Icon: {srv.icon}</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

