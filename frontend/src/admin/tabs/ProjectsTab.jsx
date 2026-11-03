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
  Briefcase, 
  ExternalLink, 
  Star,
  Sparkles
} from 'lucide-react';
import { GithubIcon } from '../../components/SocialIcons';
import { createProject, updateProject, deleteProject, fetchProjectsData } from '../../services/api';

export default function ProjectsTab({ projectsList = [], onProjectsUpdated }) {
  const [projects, setProjects] = useState(projectsList);
  const [editingProject, setEditingProject] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    technologies: '',
    github_url: '',
    live_demo_url: '',
    featured: true,
    display_order: 1,
    image_url: '',
  });

  const refreshProjects = async () => {
    const res = await fetchProjectsData();
    if (res.data) {
      setProjects(res.data);
      if (onProjectsUpdated) onProjectsUpdated(res.data);
    }
  };

  const handleStartCreate = () => {
    setProjectForm({
      title: '',
      description: '',
      technologies: 'React, Tailwind CSS, Django',
      github_url: 'https://github.com',
      live_demo_url: '',
      featured: true,
      display_order: projects.length + 1,
      image_url: '',
    });
    setEditingProject(null);
    setIsCreating(true);
    setFeedback(null);
  };

  const handleStartEdit = (proj) => {
    setProjectForm({
      id: proj.id,
      title: proj.title || '',
      description: proj.description || '',
      technologies: Array.isArray(proj.tech_list) 
        ? proj.tech_list.join(', ') 
        : (proj.technologies || ''),
      github_url: proj.github_url || proj.githubUrl || '',
      live_demo_url: proj.live_demo_url || proj.liveDemoUrl || '',
      featured: proj.featured !== undefined ? proj.featured : true,
      display_order: proj.display_order || 1,
      image_url: proj.image_url || '',
    });
    setIsCreating(false);
    setEditingProject(proj);
    setFeedback(null);
  };

  const handleCancelForm = () => {
    setIsCreating(false);
    setEditingProject(null);
  };

  const handleSaveProject = async (e) => {
    e.preventDefault();
    if (!projectForm.title.trim()) {
      setFeedback({ type: 'error', message: 'Project title is required.' });
      return;
    }

    setLoading(true);
    setFeedback(null);

    try {
      if (editingProject) {
        const res = await updateProject(editingProject.id, projectForm);
        setLoading(false);
        if (res.success) {
          setFeedback({ type: 'success', message: `Project "${projectForm.title}" updated successfully!` });
          handleCancelForm();
          await refreshProjects();
        } else {
          setFeedback({ type: 'error', message: 'Failed to update project.' });
        }
      } else {
        const res = await createProject(projectForm);
        setLoading(false);
        if (res.success) {
          setFeedback({ type: 'success', message: `Project "${projectForm.title}" created successfully!` });
          handleCancelForm();
          await refreshProjects();
        } else {
          setFeedback({ type: 'error', message: 'Failed to create project.' });
        }
      }
    } catch (err) {
      setLoading(false);
      setFeedback({ type: 'error', message: err.message });
    }
  };

  const handleDeleteProject = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) return;
    setLoading(true);
    try {
      const res = await deleteProject(id);
      setLoading(false);
      if (res.success) {
        setFeedback({ type: 'success', message: `Project "${title}" deleted.` });
        await refreshProjects();
      } else {
        setFeedback({ type: 'error', message: 'Failed to delete project.' });
      }
    } catch (err) {
      setLoading(false);
      setFeedback({ type: 'error', message: err.message });
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Tab Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>Projects Showcase Control</span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Create, edit, feature, and delete full-stack projects displayed to visitors.
          </p>
        </div>

        {!isCreating && !editingProject && (
          <button
            onClick={handleStartCreate}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-blue-600/30 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Project</span>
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
      {(isCreating || editingProject) && (
        <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-blue-500/30 shadow-2xl animate-in slide-in-from-top-3 duration-200">
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-400" />
              <span>{editingProject ? `Edit Project: ${editingProject.title}` : 'Add New Project'}</span>
            </h3>
            <button
              onClick={handleCancelForm}
              className="p-1 rounded-lg text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSaveProject} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              
              {/* Project Title */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Project Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. DevTrack, AI Chatbot"
                  value={projectForm.title}
                  onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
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
                  value={projectForm.display_order}
                  onChange={(e) => setProjectForm({ ...projectForm, display_order: parseInt(e.target.value) || 1 })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm"
                />
              </div>

              {/* Technologies */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Technologies (comma-separated)
                </label>
                <input
                  type="text"
                  placeholder="React, Django, PostgreSQL, Tailwind CSS"
                  value={projectForm.technologies}
                  onChange={(e) => setProjectForm({ ...projectForm, technologies: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm"
                />
              </div>

              {/* Featured Toggle */}
              <div className="flex items-center gap-3 pt-6">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={projectForm.featured}
                    onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  <span className="ml-3 text-xs font-semibold text-slate-300">
                    Featured Project
                  </span>
                </label>
              </div>

              {/* GitHub URL */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  GitHub Repository URL
                </label>
                <input
                  type="url"
                  placeholder="https://github.com/..."
                  value={projectForm.github_url}
                  onChange={(e) => setProjectForm({ ...projectForm, github_url: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm"
                />
              </div>

              {/* Live Demo URL */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Live Demo URL (optional)
                </label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={projectForm.live_demo_url}
                  onChange={(e) => setProjectForm({ ...projectForm, live_demo_url: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm"
                />
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Project Preview Image URL (optional)
                </label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={projectForm.image_url}
                  onChange={(e) => setProjectForm({ ...projectForm, image_url: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm"
                />
              </div>

            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                Project Description & Architecture Highlights
              </label>
              <textarea
                rows={3}
                required
                placeholder="What does this project do, what challenges were solved, and what makes it special?"
                value={projectForm.description}
                onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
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
                <span>{editingProject ? 'Update Project' : 'Create Project'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Projects List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((proj, idx) => {
          const techList = Array.isArray(proj.tech_list)
            ? proj.tech_list
            : (proj.technologies ? proj.technologies.split(',').map(t => t.trim()) : []);

          return (
            <div
              key={proj.id || idx}
              className="glass-card rounded-2xl p-6 border border-slate-800/80 hover:border-blue-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <h4 className="text-base sm:text-lg font-bold text-white">
                      {proj.title}
                    </h4>
                    {proj.featured && (
                      <span className="flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        <Star className="w-3 h-3 fill-amber-300" />
                        Featured
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleStartEdit(proj)}
                      className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-blue-600/30 text-slate-300 hover:text-blue-300 border border-slate-700/80 transition-colors"
                      title="Edit"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteProject(proj.id, proj.title)}
                      className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-red-600/30 text-slate-300 hover:text-red-300 border border-slate-700/80 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-400 mb-4 line-clamp-2 leading-relaxed">
                  {proj.description}
                </p>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {techList.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400">
                <span className="text-[11px] text-slate-500 font-mono">Order: #{proj.display_order || idx + 1}</span>
                <div className="flex items-center gap-3">
                  {(proj.github_url || proj.githubUrl) && (
                    <a
                      href={proj.github_url || proj.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 hover:text-white"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Code</span>
                    </a>
                  )}
                  {(proj.live_demo_url || proj.liveDemoUrl) && (
                    <a
                      href={proj.live_demo_url || proj.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 hover:text-cyan-400"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Demo</span>
                    </a>
                  )}
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
