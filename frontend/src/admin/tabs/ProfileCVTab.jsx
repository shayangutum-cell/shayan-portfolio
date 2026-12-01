import React, { useState, useEffect, useRef } from 'react';
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  Loader2, 
  Save, 
  Download, 
  Trash2, 
  Globe, 
  Mail, 
  MapPin, 
  GraduationCap, 
  Sparkles,
  Camera,
  Image as ImageIcon
} from 'lucide-react';
import { LinkedinIcon, YoutubeIcon, GithubIcon } from '../../components/SocialIcons';
import { updateAboutProfile, resolveMediaUrl } from '../../services/api';

const buildFormState = (aboutData) => ({
  name: aboutData?.name || "Shayan Ali",
  professional_title: aboutData?.professional_title || "Full-Stack Developer & AI Developer",
  introduction: aboutData?.introduction || "",
  biography: aboutData?.biography || "",
  location: aboutData?.location || "remote work",
  education: aboutData?.education || "Computer Science Student, Karakoram International University (KIU)",
  semester: aboutData?.semester || "3rd Semester",
  email: aboutData?.email || "shayanali33@gmail.com",
  github_url: aboutData?.github_url || "https://github.com",
  linkedin_url: aboutData?.linkedin_url || "https://linkedin.com/in/shayan-ali",
  youtube_url: aboutData?.youtube_url || "https://youtube.com",
});

export default function ProfileCVTab({ aboutData, onProfileUpdated }) {
  const [formData, setFormData] = useState(() => buildFormState(aboutData));
  const [hasEdits, setHasEdits] = useState(false);
  const [syncedUpdatedAt, setSyncedUpdatedAt] = useState(aboutData?.updated_at || null);

  if (aboutData?.updated_at && aboutData.updated_at !== syncedUpdatedAt) {
    setSyncedUpdatedAt(aboutData.updated_at);
    if (!hasEdits) {
      setFormData(buildFormState(aboutData));
    }
  }

  const [cvFile, setCvFile] = useState(null);
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [failedPreviewUrl, setFailedPreviewUrl] = useState(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const previewUrlRef = useRef(null);

  const revokePreview = () => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setHasEdits(true);
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAvatarChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (!file.type.startsWith('image/')) {
        setFeedback({
          type: 'error',
          message: 'Please select a valid image file (PNG, JPG, JPEG, WEBP, GIF).',
        });
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        setFeedback({
          type: 'error',
          message: 'Image size exceeds 10MB limit. Please select a smaller photo.',
        });
        return;
      }
      revokePreview();
      const previewUrl = URL.createObjectURL(file);
      previewUrlRef.current = previewUrl;
      setAvatarFile(file);
      setAvatarPreview(previewUrl);
      setFailedPreviewUrl(null);
      setFeedback({
        type: 'info',
        message: `Selected photo "${file.name}". Click "Save All Profile & Picture Changes" to apply it to your website!`,
      });
    }
  };

  const handleRemoveAvatar = async () => {
    if (!window.confirm("Are you sure you want to remove your profile picture? The website will revert to the stylized 3D emblem.")) return;
    setSaving(true);
    try {
      const payload = new FormData();
      payload.append('remove_avatar', 'true');
      const res = await updateAboutProfile(payload);
      setSaving(false);
      if (res.success) {
        revokePreview();
        setAvatarFile(null);
        setAvatarPreview(null);
        setFailedPreviewUrl(null);
        setFeedback({ type: 'success', message: 'Profile picture removed. Stylized 3D emblem is now active.' });
        if (onProfileUpdated && res.data) onProfileUpdated(res.data);
      } else {
        setFeedback({ type: 'error', message: res.message || 'Failed to remove picture.' });
      }
    } catch (err) {
      setSaving(false);
      setFeedback({ type: 'error', message: err.message });
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      // Max 15MB
      if (file.size > 15 * 1024 * 1024) {
        setFeedback({
          type: 'error',
          message: 'File size exceeds 15MB limit. Please select a smaller PDF or document.',
        });
        return;
      }
      setCvFile(file);
      setFeedback({
        type: 'info',
        message: `Selected CV "${file.name}" (${(file.size / (1024 * 1024)).toFixed(2)} MB). Click "Save All Profile & Picture Changes" to upload!`,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    try {
      const payload = new FormData();
      Object.keys(formData).forEach(key => {
        payload.append(key, formData[key] || '');
      });

      if (avatarFile) {
        payload.append('avatar', avatarFile);
      }

      if (cvFile) {
        payload.append('cv_file', cvFile);
      }

      const res = await updateAboutProfile(payload);
      setSaving(false);

      if (res.success) {
        setFeedback({
          type: 'success',
          message: 'Profile picture, details, and CV updated successfully! Live website reflects all changes.',
        });
        revokePreview();
        setCvFile(null);
        setAvatarFile(null);
        setAvatarPreview(null);
        setFailedPreviewUrl(null);
        setHasEdits(false);
        if (res.data?.updated_at) {
          setSyncedUpdatedAt(res.data.updated_at);
        }
        if (onProfileUpdated && res.data) {
          onProfileUpdated(res.data);
        }
      } else {
        setFeedback({
          type: 'error',
          message: res.message || 'Failed to save changes. Please review the inputs.',
        });
      }
    } catch (err) {
      setSaving(false);
      setFeedback({
        type: 'error',
        message: 'Error saving profile: ' + err.message,
      });
    }
  };

  const handleRemoveCV = async () => {
    if (!window.confirm("Are you sure you want to remove the current CV file?")) return;
    setSaving(true);
    try {
      const payload = new FormData();
      payload.append('remove_cv', 'true');
      const res = await updateAboutProfile(payload);
      setSaving(false);
      if (res.success) {
        setFeedback({ type: 'success', message: 'CV file removed successfully.' });
        if (onProfileUpdated && res.data) onProfileUpdated(res.data);
      }
    } catch (err) {
      setSaving(false);
      setFeedback({ type: 'error', message: err.message });
    }
  };

  const currentCvUrl = resolveMediaUrl(aboutData?.cv_file);
  const currentAvatarUrl = avatarPreview || resolveMediaUrl(aboutData?.avatar);
  const showAvatarPreview = Boolean(currentAvatarUrl) && failedPreviewUrl !== currentAvatarUrl;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Tab Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>Profile Picture, CV & Bio Control</span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Upload your profile picture (shown in the Hero section), upload your CV, and update social links.
          </p>
        </div>

        <button
          onClick={handleSubmit}
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold text-sm shadow-xl shadow-blue-600/30 transition-all active:scale-95 disabled:opacity-50"
        >
          {saving ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Saving Changes...</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Save All Changes</span>
            </>
          )}
        </button>
      </div>

      {/* Feedback Alert */}
      {feedback && (
        <div className={`p-4 rounded-xl border text-sm flex items-start gap-3 ${
          feedback.type === 'success' 
            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' 
            : feedback.type === 'error'
            ? 'bg-red-500/10 border-red-500/30 text-red-300'
            : 'bg-blue-500/10 border-blue-500/30 text-blue-300'
        }`}>
          {feedback.type === 'success' ? (
            <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          )}
          <div>
            <p className="font-semibold">{feedback.type === 'success' ? 'Success' : 'Notice'}</p>
            <p className="mt-0.5 text-xs sm:text-sm">{feedback.message}</p>
          </div>
        </div>
      )}

      {/* Section 1: Profile Picture (Avatar) Upload & Live Preview */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-blue-500/20">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500/20 to-blue-600/30 border border-blue-500/30 flex items-center justify-center text-cyan-400 shadow-md">
            <Camera className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Profile Picture (Avatar) System</h3>
            <p className="text-xs text-slate-400">
              Upload your photo. It appears inside the glowing 3D sphere card in the Hero section of your website.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Left: Live Visual Preview Card (identical to Hero section) */}
          <div className="md:col-span-5 flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
              Website Live Preview
            </span>

            {/* Glowing 3D Sphere */}
            <div className="relative mb-3">
              <div className="w-32 h-32 rounded-full p-[3px] bg-gradient-to-tr from-cyan-400 via-blue-600 to-indigo-600 shadow-xl shadow-blue-500/30 flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-[#081020] flex items-center justify-center relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/15 to-transparent pointer-events-none z-20" />
                  
                  {showAvatarPreview ? (
                    <img
                      src={currentAvatarUrl}
                      alt="Profile preview"
                      onError={() => setFailedPreviewUrl(currentAvatarUrl)}
                      className="w-full h-full object-cover rounded-full relative z-10"
                    />
                  ) : (
                    <svg className="w-16 h-16 relative z-10" viewBox="0 0 100 100" fill="none">
                      <defs>
                        <linearGradient id="avatarLogoSPreview" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#38bdf8" />
                          <stop offset="50%" stopColor="#3b82f6" />
                          <stop offset="100%" stopColor="#a855f7" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M72 32 C72 23 60 20 50 20 C36 20 28 27 28 36 C28 48 42 50 56 54 C68 58 72 64 72 72 C72 82 60 86 48 86 C34 86 26 78 26 68"
                        stroke="url(#avatarLogoSPreview)"
                        strokeWidth="14"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </div>
              </div>
            </div>

            <p className="text-sm font-bold text-white mt-1">
              {formData.name || "Shayan Ali"}
            </p>
            <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full mt-2 ${
              currentAvatarUrl 
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
            }`}>
              {currentAvatarUrl ? (avatarPreview ? 'New Photo Selected (Click Save)' : 'Custom Photo Live') : 'Default 3D Emblem Active'}
            </span>
          </div>

          {/* Right: Upload Dropzone & Actions */}
          <div className="md:col-span-7 space-y-4">
            
            {/* Image Dropzone */}
            <div className="relative border-2 border-dashed border-cyan-500/30 hover:border-cyan-400/60 rounded-2xl p-6 text-center transition-colors bg-cyan-950/10">
              <input
                type="file"
                id="avatarFileInput"
                accept="image/png,image/jpeg,image/jpg,image/webp,image/gif"
                onChange={handleAvatarChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <div className="flex flex-col items-center pointer-events-none">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center mb-2">
                  <ImageIcon className="w-6 h-6" />
                </div>
                <p className="text-sm font-semibold text-white mb-1">
                  {avatarFile ? `Selected: ${avatarFile.name}` : "Click or drag & drop a new profile picture"}
                </p>
                <p className="text-xs text-slate-400">
                  Supports JPG, PNG, WEBP, GIF (Square aspect ratio recommended, max 10MB)
                </p>
              </div>
            </div>

            {/* Quick buttons */}
            <div className="flex items-center gap-3">
              <label
                htmlFor="avatarFileInput"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-xs sm:text-sm cursor-pointer shadow-md transition-all active:scale-95"
              >
                <Upload className="w-4 h-4" />
                <span>Choose New Photo</span>
              </label>

              {(aboutData?.avatar || avatarPreview) && (
                <button
                  type="button"
                  onClick={handleRemoveAvatar}
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-950/40 hover:bg-red-900/50 text-red-400 hover:text-red-300 font-medium text-xs sm:text-sm border border-red-900/40 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Remove Picture</span>
                </button>
              )}
            </div>

          </div>

        </div>
      </div>

      {/* Section 2: CV / Resume File Upload */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-blue-500/20">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500/20 to-blue-600/30 border border-blue-500/30 flex items-center justify-center text-cyan-400 shadow-md">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">CV / Resume File Upload</h3>
            <p className="text-xs text-slate-400">
              This document will be automatically downloaded whenever clients click "Download CV" on the website.
            </p>
          </div>
        </div>

        {/* Current CV Status */}
        <div className="mb-6 p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${currentCvUrl ? 'bg-emerald-400' : 'bg-amber-400'}`} />
            <div>
              <p className="text-sm font-semibold text-white">
                {currentCvUrl ? 'Current CV is Live on Website' : 'No CV File Uploaded Yet'}
              </p>
              <p className="text-xs text-slate-400">
                {currentCvUrl 
                  ? `File path: ${currentCvUrl.split('/').pop()} (${aboutData?.cv_downloads || 0} client downloads recorded)`
                  : 'Upload your PDF or Word document below to activate the "Download CV" button'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {currentCvUrl && (
              <>
                <a
                  href={currentCvUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 text-xs font-medium border border-blue-500/30 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Test Download</span>
                </a>
                <button
                  type="button"
                  onClick={handleRemoveCV}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600/10 hover:bg-red-600/20 text-red-400 text-xs font-medium border border-red-500/20 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* File Dropzone */}
        <div className="relative border-2 border-dashed border-blue-500/30 hover:border-blue-400/60 rounded-2xl p-8 text-center transition-colors bg-blue-950/10">
          <input
            type="file"
            id="cvFileInput"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div className="flex flex-col items-center pointer-events-none">
            <div className="w-14 h-14 rounded-2xl bg-blue-500/15 text-blue-400 flex items-center justify-center mb-3">
              <Upload className="w-7 h-7" />
            </div>
            <p className="text-sm font-semibold text-white mb-1">
              {cvFile ? `Selected: ${cvFile.name}` : "Click to select or drag and drop your CV file"}
            </p>
            <p className="text-xs text-slate-400">
              Supports PDF, DOC, DOCX up to 15MB
            </p>
            {cvFile && (
              <span className="mt-3 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-medium flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> Ready to upload — click Save All Changes
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Section 3: Social Media & Channels (LinkedIn, YouTube, GitHub, Email) */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-blue-500/20">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500/20 to-purple-600/30 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shadow-md">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Social Links & Online Presence</h3>
            <p className="text-xs text-slate-400">
              Update your LinkedIn, YouTube channel, GitHub, and contact email.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* LinkedIn URL */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2 flex items-center gap-1.5">
              <LinkedinIcon className="w-4 h-4 text-blue-400" />
              <span>LinkedIn Profile URL</span>
            </label>
            <input
              type="url"
              name="linkedin_url"
              value={formData.linkedin_url}
              onChange={handleInputChange}
              placeholder="https://linkedin.com/in/shayan-ali"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm"
            />
          </div>

          {/* YouTube Channel URL */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2 flex items-center gap-1.5">
              <YoutubeIcon className="w-4 h-4 text-red-400" />
              <span>YouTube Channel URL</span>
            </label>
            <input
              type="url"
              name="youtube_url"
              value={formData.youtube_url}
              onChange={handleInputChange}
              placeholder="https://youtube.com/@shayan-ali"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm"
            />
          </div>

          {/* GitHub Profile URL */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2 flex items-center gap-1.5">
              <GithubIcon className="w-4 h-4 text-slate-400" />
              <span>GitHub Profile URL</span>
            </label>
            <input
              type="url"
              name="github_url"
              value={formData.github_url}
              onChange={handleInputChange}
              placeholder="https://github.com/shayan-ali"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm"
            />
          </div>

          {/* Public Email */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2 flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-cyan-400" />
              <span>Public Contact Email</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="shayanali33@gmail.com"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm"
            />
          </div>
        </div>
      </div>

      {/* Section 4: Identity & Biography */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-blue-500/20">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500/20 to-teal-600/30 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-md">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Identity, Bio & Academic Background</h3>
            <p className="text-xs text-slate-400">
              Customize your hero text, about story, KIU university degree, and location.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
          {/* Full Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Shayan Ali"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm"
            />
          </div>

          {/* Professional Title */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">
              Professional Title
            </label>
            <input
              type="text"
              name="professional_title"
              value={formData.professional_title}
              onChange={handleInputChange}
              placeholder="Full-Stack Developer & AI Developer"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm"
            />
          </div>

          {/* University / Education */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-purple-400" />
              <span>Academic Degree / University</span>
            </label>
            <input
              type="text"
              name="education"
              value={formData.education}
              onChange={handleInputChange}
              placeholder="Computer Science Student, Karakoram International University (KIU)"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm"
            />
          </div>

          {/* Current Status / Semester */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">
              Current Semester / Status
            </label>
            <input
              type="text"
              name="semester"
              value={formData.semester}
              onChange={handleInputChange}
              placeholder="3rd Semester"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm"
            />
          </div>

          {/* Location */}
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-300 mb-2 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>Location / Work Availability</span>
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              placeholder="remote work (Sikandarabad Nagar, Pakistan)"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm"
            />
          </div>
        </div>

        {/* Short Hero Introduction */}
        <div className="mb-5">
          <label className="block text-xs font-semibold text-slate-300 mb-2">
            Hero Introduction Tagline
          </label>
          <textarea
            name="introduction"
            rows={2}
            value={formData.introduction}
            onChange={handleInputChange}
            placeholder="Short 1-2 sentence hook displayed in the Hero banner"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm leading-relaxed"
          />
        </div>

        {/* Detailed Biography */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2">
            Detailed About Me Biography
          </label>
          <textarea
            name="biography"
            rows={4}
            value={formData.biography}
            onChange={handleInputChange}
            placeholder="Detailed background, passion, and engineering journey"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-blue-500 focus:outline-none text-white text-sm leading-relaxed"
          />
        </div>

      </div>

      {/* Bottom Save Bar */}
      <div className="flex justify-end pt-4">
        <button
          onClick={handleSubmit}
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold text-sm shadow-xl shadow-blue-600/30 transition-all active:scale-95 disabled:opacity-50"
        >
          {saving ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Saving Changes...</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Save All Profile & Picture Changes</span>
            </>
          )}
        </button>
      </div>

    </div>
  );
}
