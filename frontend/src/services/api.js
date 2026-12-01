import { PROFILE_CONFIG } from '../config/profile';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

function getBackendOrigin() {
  if (/^https?:\/\//i.test(API_BASE_URL)) {
    try {
      return new URL(API_BASE_URL).origin;
    } catch {
      return '';
    }
  }
  return '';
}

/**
 * Resolve an asset/avatar URL returned by the backend so it works across
 * localhost, LAN devices, Vite proxy, and production deployments.
 */
export function resolveMediaUrl(url) {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith('data:') || trimmed.startsWith('blob:')) {
    return trimmed;
  }

  const backendOrigin = getBackendOrigin();

  if (/^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      const pathAndQuery = `${parsed.pathname}${parsed.search}`;
      return backendOrigin ? `${backendOrigin}${pathAndQuery}` : pathAndQuery;
    } catch {
      return trimmed;
    }
  }

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  const normalizedPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return backendOrigin ? `${backendOrigin}${normalizedPath}` : normalizedPath;
}

/**
 * Fetch About Profile from Django backend with fallback
 */
export async function fetchAboutData() {
  try {
    const res = await fetch(`${API_BASE_URL}/about/`, {
      headers: { 'Accept': 'application/json' },
      cache: 'no-store',
    });
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const data = await res.json();
    return { data, isBackend: true };
  } catch (err) {
    console.warn("Backend /api/about/ offline, using local config fallback:", err.message);
    return {
      data: {
        name: PROFILE_CONFIG.name,
        professional_title: PROFILE_CONFIG.title,
        introduction: PROFILE_CONFIG.tagline,
        biography: PROFILE_CONFIG.about.bio,
        location: PROFILE_CONFIG.about.location,
        education: PROFILE_CONFIG.about.education,
        semester: PROFILE_CONFIG.about.currentStatus,
        email: PROFILE_CONFIG.contact.email,
        github_url: PROFILE_CONFIG.contact.github,
        linkedin_url: PROFILE_CONFIG.contact.linkedin,
        youtube_url: PROFILE_CONFIG.contact.youtube,
        avatar: null,
        cv_file: null,
        cv_downloads: 0,
      },
      isBackend: false,
    };
  }
}

/**
 * Update About Profile (supports multipart FormData for CV and avatar uploads)
 */
export async function updateAboutProfile(data) {
  try {
    const isFormData = data instanceof FormData;
    const headers = { 'Accept': 'application/json' };
    if (!isFormData) {
      headers['Content-Type'] = 'application/json';
    }

    const res = await fetch(`${API_BASE_URL}/about/`, {
      method: 'PATCH',
      headers,
      body: isFormData ? data : JSON.stringify(data),
    });

    const result = await res.json();
    if (!res.ok) {
      return { success: false, message: result.message || "Failed to update profile", errors: result.errors };
    }
    return { success: true, message: result.message || "Profile updated successfully!", data: result.data || result };
  } catch (err) {
    return { success: false, message: "Network error updating profile: " + err.message };
  }
}

/**
 * Fetch Skills from Django backend with fallback
 */
export async function fetchSkillsData() {
  try {
    const res = await fetch(`${API_BASE_URL}/skills/`, {
      headers: { 'Accept': 'application/json' },
    });
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const data = await res.json();
    return { data, isBackend: true };
  } catch (err) {
    console.warn("Backend /api/skills/ offline, using local config fallback:", err.message);
    return {
      data: PROFILE_CONFIG.skills.map(s => ({
        id: s.id,
        name: s.name,
        icon: s.icon,
        category: "Core Skills",
        display_order: s.id,
        proficiency: "Advanced",
      })),
      isBackend: false,
    };
  }
}

export async function createSkill(skillData) {
  try {
    const res = await fetch(`${API_BASE_URL}/skills/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(skillData),
    });
    const data = await res.json();
    if (!res.ok) return { success: false, errors: data };
    return { success: true, data };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

export async function updateSkill(id, skillData) {
  try {
    const res = await fetch(`${API_BASE_URL}/skills/${id}/`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(skillData),
    });
    const data = await res.json();
    if (!res.ok) return { success: false, errors: data };
    return { success: true, data };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

export async function deleteSkill(id) {
  try {
    const res = await fetch(`${API_BASE_URL}/skills/${id}/`, { method: 'DELETE' });
    if (!res.ok && res.status !== 204) return { success: false };
    return { success: true };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

/**
 * Fetch Services from Django backend with fallback
 */
export async function fetchServicesData() {
  try {
    const res = await fetch(`${API_BASE_URL}/services/`, {
      headers: { 'Accept': 'application/json' },
    });
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const data = await res.json();
    return { data, isBackend: true };
  } catch (err) {
    console.warn("Backend /api/services/ offline, using local config fallback:", err.message);
    return {
      data: PROFILE_CONFIG.services,
      isBackend: false,
    };
  }
}

export async function createService(serviceData) {
  try {
    const res = await fetch(`${API_BASE_URL}/services/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(serviceData),
    });
    const data = await res.json();
    if (!res.ok) return { success: false, errors: data };
    return { success: true, data };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

export async function updateService(id, serviceData) {
  try {
    const res = await fetch(`${API_BASE_URL}/services/${id}/`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(serviceData),
    });
    const data = await res.json();
    if (!res.ok) return { success: false, errors: data };
    return { success: true, data };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

export async function deleteService(id) {
  try {
    const res = await fetch(`${API_BASE_URL}/services/${id}/`, { method: 'DELETE' });
    if (!res.ok && res.status !== 204) return { success: false };
    return { success: true };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

/**
 * Fetch Projects from Django backend with fallback
 */
export async function fetchProjectsData() {
  try {
    const res = await fetch(`${API_BASE_URL}/projects/`, {
      headers: { 'Accept': 'application/json' },
    });
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const data = await res.json();
    return { data, isBackend: true };
  } catch (err) {
    console.warn("Backend /api/projects/ offline, using local config fallback:", err.message);
    return {
      data: PROFILE_CONFIG.projects.map(p => ({
        id: p.id,
        title: p.title,
        slug: p.title.toLowerCase().replace(/\s+/g, '-'),
        description: p.description,
        technologies: p.technologies.join(', '),
        tech_list: p.technologies,
        github_url: p.githubUrl,
        live_demo_url: p.liveDemoUrl,
        featured: p.featured,
      })),
      isBackend: false,
    };
  }
}

export async function createProject(projectData) {
  try {
    const isFormData = projectData instanceof FormData;
    const headers = { 'Accept': 'application/json' };
    if (!isFormData) headers['Content-Type'] = 'application/json';

    const res = await fetch(`${API_BASE_URL}/projects/`, {
      method: 'POST',
      headers,
      body: isFormData ? projectData : JSON.stringify(projectData),
    });
    const data = await res.json();
    if (!res.ok) return { success: false, errors: data };
    return { success: true, data };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

export async function updateProject(id, projectData) {
  try {
    const isFormData = projectData instanceof FormData;
    const headers = { 'Accept': 'application/json' };
    if (!isFormData) headers['Content-Type'] = 'application/json';

    const res = await fetch(`${API_BASE_URL}/projects/${id}/`, {
      method: 'PATCH',
      headers,
      body: isFormData ? projectData : JSON.stringify(projectData),
    });
    const data = await res.json();
    if (!res.ok) return { success: false, errors: data };
    return { success: true, data };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

export async function deleteProject(id) {
  try {
    const res = await fetch(`${API_BASE_URL}/projects/${id}/`, { method: 'DELETE' });
    if (!res.ok && res.status !== 204) return { success: false };
    return { success: true };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

/**
 * Send Contact Message to Django backend
 */
export async function sendContactMessage(payload) {
  try {
    const res = await fetch(`${API_BASE_URL}/contact/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) {
      return {
        success: false,
        message: data.message || "Failed to submit message.",
        errors: data.errors || {},
      };
    }

    return {
      success: true,
      message: data.message || "Your message has been sent successfully!",
      data: data.data,
    };
  } catch (err) {
    return {
      success: false,
      message: "Unable to connect to the backend server. Please verify the Django server is running on http://127.0.0.1:8000.",
      errors: { network: err.message },
    };
  }
}

/**
 * Fetch Contact Messages for Admin Dashboard
 */
export async function fetchContactMessages(isReadFilter = null) {
  try {
    let url = `${API_BASE_URL}/contact/messages/`;
    if (isReadFilter !== null) {
      url += `?is_read=${isReadFilter}`;
    }
    const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const data = await res.json();
    return { success: true, data };
  } catch (err) {
    return { success: false, message: err.message, data: [] };
  }
}

export async function updateContactMessage(id, payload) {
  try {
    const res = await fetch(`${API_BASE_URL}/contact/messages/${id}/`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) return { success: false };
    return { success: true, data };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

export async function deleteContactMessage(id) {
  try {
    const res = await fetch(`${API_BASE_URL}/contact/messages/${id}/`, { method: 'DELETE' });
    if (!res.ok && res.status !== 204) return { success: false };
    return { success: true };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

/**
 * Fetch Admin Stats and Telemetry
 */
export async function fetchAdminStats() {
  try {
    const res = await fetch(`${API_BASE_URL}/admin/stats/`, {
      headers: { 'Accept': 'application/json' },
    });
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const data = await res.json();
    return { success: true, data };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

/**
 * Admin Login Authentication
 */
export async function adminLogin(username, password) {
  try {
    const res = await fetch(`${API_BASE_URL}/admin/login/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    return data;
  } catch (err) {
    return { 
      success: false, 
      message: "Cannot connect to the Django backend. Please ensure the backend is running with: python backend/manage.py runserver",
      isNetworkError: true,
    };
  }
}

/**
 * Admin Password Change
 */
export async function adminChangePassword(username, currentPassword, newPassword) {
  try {
    const res = await fetch(`${API_BASE_URL}/admin/change-password/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        username,
        current_password: currentPassword,
        new_password: newPassword,
      }),
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: "Network connection error: " + err.message };
  }
}

/**
 * Client-Side Visitor Telemetry Ping
 */
export async function trackVisitorPage(pagePath = '/') {
  try {
    await fetch(`${API_BASE_URL}/track/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        page_path: pagePath,
        referrer: typeof document !== 'undefined' ? document.referrer : '',
      }),
    });
  } catch (e) {
    // Non-blocking telemetry
  }
}

/**
 * Track CV Download
 */
export async function trackCVDownload() {
  try {
    await fetch(`${API_BASE_URL}/track/cv-download/`, {
      method: 'POST',
    });
  } catch (e) {
    // Non-blocking
  }
}
