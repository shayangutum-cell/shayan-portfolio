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
  Sparkles,
  ArrowUpDown,
  Layers
} from 'lucide-react';
import SkillIcon from '../../components/SkillIcon';
import { createSkill, updateSkill, deleteSkill, fetchSkillsData } from '../../services/api';

const COMMON_ICONS = [
  'python',
  'react',
  'cpp',
  'tailwind',
  'github',
  'problem-solving',
  'django',
  'javascript',
  'typescript',
  'nodejs',
  'docker',
  'database',
  'bot',
  'globe',
  'server',
];

export default function SkillsTab({ skillsList = [], onSkillsUpdated }) {
  const [skills, setSkills] = useState(skillsList);
  const [editingSkill, setEditingSkill] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  // Form state for add/edit
  const [skillForm, setSkillForm] = useState({
    name: '',
    icon: 'python',
    category: 'Core Skills',
    display_order: 1,
    proficiency: 'Advanced',
  });

  const refreshSkills = async () => {
    const res = await fetchSkillsData();
    if (res.data) {
      setSkills(res.data);
      if (onSkillsUpdated) onSkillsUpdated(res.data);
    }
  };

  const handleStartCreate = () => {
    setSkillForm({
      name: '',
      icon: 'python',
      category: 'Core Skills',
      display_order: skills.length + 1,
      proficiency: 'Advanced',
    });
    setEditingSkill(null);
    setIsCreating(true);
    setFeedback(null);
  };

  const handleStartEdit = (skill) => {
    setSkillForm({
      id: skill.id,
      name: skill.name,
      icon: skill.icon || 'python',
      category: skill.category || 'Core Skills',
      display_order: skill.display_order || 1,
      proficiency: skill.proficiency || 'Advanced',
    });
    setIsCreating(false);
    setEditingSkill(skill);
    setFeedback(null);
  };

  const handleCancelForm = () => {
    setIsCreating(false);
    setEditingSkill(null);
  };

  const handleSaveSkill = async (e) => {
    e.preventDefault();
    if (!skillForm.name.trim()) {
      setFeedback({ type: 'error', message: 'Skill name is required.' });
      return;
    }

    setLoading(true);
    setFeedback(null);

    try {
      if (editingSkill) {
        const res = await updateSkill(editingSkill.id, skillForm);
        setLoading(false);
        if (res.success) {
          setFeedback({ type: 'success', message: `Skill "${skillForm.name}" updated successfully!` });
          handleCancelForm();
          await refreshSkills();
        } else {
          setFeedback({ type: 'error', message: 'Failed to update skill.' });
        }
      } else {
        const res = await createSkill(skillForm);
        setLoading(false);
        if (res.success) {
          setFeedback({ type: 'success', message: `Skill "${skillForm.name}" added successfully!` });
          handleCancelForm();
          await refreshSkills();
        } else {
          setFeedback({ type: 'error', message: 'Failed to create skill.' });
        }
      }
    } catch (err) {
      setLoading(false);
      setFeedback({ type: 'error', message: err.message });
    }
  };

  const handleDeleteSkill = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;
    setLoading(true);
    try {
      const res = await deleteSkill(id);
      setLoading(false);
      if (res.success) {
        setFeedback({ type: 'success', message: `Skill "${name}" deleted successfully.` });
        await refreshSkills();
      } else {
        setFeedback({ type: 'error', message: 'Failed to delete skill.' });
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
            <span>Skills & Tech Stack Control</span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Add, update, re-order, and delete technical skills showcased in the About & Skills split section.
          </p>
        </div>

        {!isCreating && !editingSkill && (
          <button
            onClick={handleStartCreate}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-blue-600/30 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Skill</span>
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

      {/* Add / Edit Form Modal / Box */}
      {(isCreating || editingSkill) && (
        <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-blue-500/30 shadow-2xl animate-in slide-in-from-top-3 duration-200">
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-400" />
              <span>{editingSkill ? `Edit Skill: ${editingSkill.name}` : 'Add New Skill'}</span>
            </h3>
            <button
              onClick={handleCancelForm}
              className="p-1 rounded-lg text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSaveSkill} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              
              {/* Skill Name */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Skill Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Next.js, Docker, Python"
                  value={skillForm.name}
                  onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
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
                  value={skillForm.display_order}
                  onChange={(e) => setSkillForm({ ...skillForm, display_order: parseInt(e.target.value) || 1 })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Category
                </label>
                <input
                  type="text"
                  placeholder="e.g. Frontend, Core Skills"
                  value={skillForm.category}
                  onChange={(e) => setSkillForm({ ...skillForm, category: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm"
                />
              </div>

            </div>

            {/* Icon Identifier & Common Presets */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                Icon Identifier
              </label>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {COMMON_ICONS.map((iconKey) => (
                  <button
                    key={iconKey}
                    type="button"
                    onClick={() => setSkillForm({ ...skillForm, icon: iconKey })}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                      skillForm.icon === iconKey
                        ? 'bg-blue-600/30 border-blue-400 text-blue-300 shadow-md shadow-blue-500/20'
                        : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                    }`}
                  >
                    <SkillIcon icon={iconKey} className="w-3.5 h-3.5" />
                    <span>{iconKey}</span>
                  </button>
                ))}
              </div>
              <input
                type="text"
                placeholder="Custom icon identifier (e.g. react, python, tailwind, etc.)"
                value={skillForm.icon}
                onChange={(e) => setSkillForm({ ...skillForm, icon: e.target.value.toLowerCase().trim() })}
                className="w-full max-w-sm px-4 py-2 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-xs font-mono"
              />
            </div>

            {/* Form Actions */}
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
                <span>{editingSkill ? 'Update Skill' : 'Create Skill'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.map((skill, index) => (
          <div
            key={skill.id || index}
            className="glass-card rounded-2xl p-5 border border-slate-800/80 hover:border-blue-500/40 transition-all flex items-center justify-between group"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-slate-900/90 border border-slate-700/80 flex items-center justify-center text-white shadow-inner group-hover:border-blue-400/50 transition-colors">
                <SkillIcon icon={skill.icon} className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-500">#{skill.display_order || index + 1}</span>
                  <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-blue-300 transition-colors">
                    {skill.name}
                  </h4>
                </div>
                <p className="text-xs text-slate-400">
                  {skill.category || 'Core Skill'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => handleStartEdit(skill)}
                className="p-2 rounded-lg bg-slate-800/70 hover:bg-blue-600/30 text-slate-300 hover:text-blue-300 border border-slate-700/80 hover:border-blue-500/30 transition-colors"
                title="Edit Skill"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDeleteSkill(skill.id, skill.name)}
                className="p-2 rounded-lg bg-slate-800/70 hover:bg-red-600/30 text-slate-300 hover:text-red-300 border border-slate-700/80 hover:border-red-500/30 transition-colors"
                title="Delete Skill"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

