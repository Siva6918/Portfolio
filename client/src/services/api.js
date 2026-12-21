import axios from 'axios';
import { 
  fallbackProfile, 
  fallbackProjects, 
  fallbackSkills, 
  fallbackExperience, 
  fallbackCertifications, 
  fallbackAchievements, 
  fallbackNotes 
} from './mockData';

const defaultDevUrl = 'http://localhost:5000/api';
const defaultProdUrl = 'https://siva-space-api.onrender.com/api';
const rawApiUrl = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? defaultDevUrl : defaultProdUrl);
export const API_BASE = rawApiUrl.endsWith('/api') ? rawApiUrl : `${rawApiUrl.replace(/\/+$/, '')}/api`;

// Derive the server origin from the API base URL (strip trailing /api)
const SERVER_ORIGIN = API_BASE.replace(/\/api\/?$/, '');

/**
 * Builds a clean, fully-qualified API URL for an endpoint path
 */
export const buildApiUrl = (endpoint) => {
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const base = API_BASE.replace(/\/+$/, '');
  if (base.endsWith('/api') && cleanEndpoint.startsWith('/api/')) {
    return `${base}${cleanEndpoint.substring(4)}`;
  }
  return `${base}${cleanEndpoint}`;
};

/**
 * Resolves a media path (like /uploads/file.jpg or uploads/file.jpg) into a full URL
 * pointing at the server with optional timestamp cache-busting.
 */
export const resolveMediaUrl = (path, updatedAt) => {
  if (!path) return '';
  
  // Data URIs don't need server origin or query strings
  if (path.startsWith('data:')) return path;
  
  let resolved = path;
  
  if (!path.startsWith('http://') && !path.startsWith('https://')) {
    // Normalize path with leading slash
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    
    // Server-hosted upload — prefix with server origin
    if (normalizedPath.startsWith('/uploads/')) {
      resolved = `${SERVER_ORIGIN}${normalizedPath}`;
    }
  }

  // Append cache-busting timestamp query string if updatedAt is provided
  if (updatedAt && !resolved.startsWith('data:')) {
    const timestamp = new Date(updatedAt).getTime();
    if (!isNaN(timestamp) && timestamp > 0) {
      const separator = resolved.includes('?') ? '&' : '?';
      resolved = `${resolved}${separator}v=${timestamp}`;
    }
  }

  return resolved;
};

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json'
  }
});

const FALLBACK_MAP = {
  '/profile': fallbackProfile,
  '/projects': fallbackProjects,
  '/skills': fallbackSkills,
  '/experience': fallbackExperience,
  '/certifications': fallbackCertifications,
  '/achievements': fallbackAchievements,
  '/notes': fallbackNotes,
};

// Interceptor to inject Authorization header or x-admin-password header if stored
api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

const mergeResumeData = (url, payload) => {
  if (typeof window !== 'undefined' && window.location.pathname.startsWith('/admin')) {
    return payload;
  }
  if (!payload || !payload.data) return payload;

  if (url === '/profile' && typeof payload.data === 'object' && !Array.isArray(payload.data)) {
    const live = payload.data;
    const rawGh = live.socials?.github || live.github;
    const safeGithub =
      rawGh && !rawGh.toLowerCase().includes('github.com/vasanreddy')
        ? rawGh
        : fallbackProfile.github;
    return {
      ...payload,
      data: {
        ...fallbackProfile,
        ...live,
        name: fallbackProfile.name,
        role: fallbackProfile.role,
        headline: fallbackProfile.headline,
        bio: fallbackProfile.bio,
        shortBio: fallbackProfile.shortBio,
        email: fallbackProfile.email,
        github: safeGithub,
        socials: {
          ...fallbackProfile.socials,
          ...(live.socials || {}),
          github: safeGithub,
        },
        stats: {
          ...fallbackProfile.stats,
          ...(live.stats || {}),
          codingProblems: '400+',
        },
      },
    };
  }

  const keyFor = {
    '/experience': (item) => `${(item.role || '').toLowerCase()}::${(item.company || '').toLowerCase()}`,
    '/skills': (item) => (item.name || '').toLowerCase(),
    '/projects': (item) => (item.slug || item.title || '').toLowerCase(),
    '/certifications': (item) => (item.title || '').toLowerCase(),
    '/achievements': (item) => (item.title || '').toLowerCase(),
  };

  const matched = Object.keys(keyFor).find((k) => url === k || url.startsWith(`${k}?`));
  if (matched && Array.isArray(payload.data) && Array.isArray(FALLBACK_MAP[matched])) {
    const getKey = keyFor[matched];
    const fallbackItems = FALLBACK_MAP[matched];
    const existingKeys = new Set(payload.data.map(getKey));
    const missing = fallbackItems.filter((item) => !existingKeys.has(getKey(item)));
    // Put new resume items first so Outlier AI, CareerGPT, AI skills, etc. appear prominently
    return {
      ...payload,
      data: [...missing, ...payload.data],
    };
  }

  return payload;
};

// Response interceptor: Cache successful GET requests and resolve cached/fallback data on network timeout
api.interceptors.response.use(
  (response) => {
    if (response.config.method === 'get' && response.data) {
      response.data = mergeResumeData(response.config.url || '', response.data);
      try {
        const cacheKey = `siva_cache_${response.config.url}`;
        localStorage.setItem(cacheKey, JSON.stringify(response.data));
      } catch (e) {
        // LocalStorage quota or disabled
      }
    }
    return response;
  },
  (error) => {
    const url = error.config?.url;
    if (error.config?.method === 'get' && url) {
      try {
        const cached = localStorage.getItem(`siva_cache_${url}`);
        if (cached) {
          return Promise.resolve({ data: mergeResumeData(url, JSON.parse(cached)), status: 200, statusText: 'OK (Cached)' });
        }
      } catch (e) {}

      const matchedKey = Object.keys(FALLBACK_MAP).find(k => url.includes(k));
      if (matchedKey) {
        return Promise.resolve({
          data: { success: true, data: FALLBACK_MAP[matchedKey] },
          status: 200,
          statusText: 'OK (Instant Fallback)'
        });
      }
    }
    return Promise.reject(error);
  }
);

const authHeader = (pwd) => (pwd ? { headers: { 'x-admin-password': pwd } } : {});

export const getProfile = () => api.get('/profile');
export const updateProfile = (data, pwd) => api.put('/profile', data, authHeader(pwd));

export const getEducation = () => api.get('/education');
export const createEducation = (data, pwd) => api.post('/education', data, authHeader(pwd));
export const updateEducation = (id, data, pwd) => api.put(`/education/${id}`, data, authHeader(pwd));
export const deleteEducation = (id, pwd) => api.delete(`/education/${id}`, authHeader(pwd));

export const getSkillCategories = () => api.get('/skill-categories');
export const createSkillCategory = (data, pwd) => api.post('/skill-categories', data, authHeader(pwd));
export const updateSkillCategory = (id, data, pwd) => api.put(`/skill-categories/${id}`, data, authHeader(pwd));
export const deleteSkillCategory = (id, pwd) => api.delete(`/skill-categories/${id}`, authHeader(pwd));

export const getSkills = () => api.get('/skills');
export const createSkill = (data, pwd) => api.post('/skills', data, authHeader(pwd));
export const updateSkill = (id, data, pwd) => api.put(`/skills/${id}`, data, authHeader(pwd));
export const deleteSkill = (id, pwd) => api.delete(`/skills/${id}`, authHeader(pwd));

export const getExperience = () => api.get('/experience');
export const createExperience = (data, pwd) => api.post('/experience', data, authHeader(pwd));
export const updateExperience = (id, data, pwd) => api.put(`/experience/${id}`, data, authHeader(pwd));
export const deleteExperience = (id, pwd) => api.delete(`/experience/${id}`, authHeader(pwd));

export const getProjects = () => api.get('/projects');
export const getProjectBySlug = (slug) => api.get(`/projects/${slug}`);
export const createProject = (data, pwd) => api.post('/projects', data, authHeader(pwd));
export const updateProject = (id, data, pwd) => api.put(`/projects/${id}`, data, authHeader(pwd));
export const deleteProject = (id, pwd) => api.delete(`/projects/${id}`, authHeader(pwd));

export const getCertifications = () => api.get('/certifications');
export const createCertification = (data, pwd) => api.post('/certifications', data, authHeader(pwd));
export const updateCertification = (id, data, pwd) => api.put(`/certifications/${id}`, data, authHeader(pwd));
export const deleteCertification = (id, pwd) => api.delete(`/certifications/${id}`, authHeader(pwd));

export const getAchievements = () => api.get('/achievements');
export const createAchievement = (data, pwd) => api.post('/achievements', data, authHeader(pwd));
export const updateAchievement = (id, data, pwd) => api.put(`/achievements/${id}`, data, authHeader(pwd));
export const deleteAchievement = (id, pwd) => api.delete(`/achievements/${id}`, authHeader(pwd));

export const getSocialLinks = () => api.get('/social-links');
export const createSocialLink = (data, pwd) => api.post('/social-links', data, authHeader(pwd));
export const updateSocialLink = (id, data, pwd) => api.put(`/social-links/${id}`, data, authHeader(pwd));
export const deleteSocialLink = (id, pwd) => api.delete(`/social-links/${id}`, authHeader(pwd));

export const getCodingProfiles = () => api.get('/coding-profiles');
export const createCodingProfile = (data, pwd) => api.post('/coding-profiles', data, authHeader(pwd));
export const updateCodingProfile = (id, data, pwd) => api.put(`/coding-profiles/${id}`, data, authHeader(pwd));
export const deleteCodingProfile = (id, pwd) => api.delete(`/coding-profiles/${id}`, authHeader(pwd));

export const getContacts = () => api.get('/contacts');
export const createContact = (data, pwd) => api.post('/contacts', data, authHeader(pwd));
export const updateContact = (id, data, pwd) => api.put(`/contacts/${id}`, data, authHeader(pwd));
export const deleteContact = (id, pwd) => api.delete(`/contacts/${id}`, authHeader(pwd));

export const getCareerNodes = () => api.get('/career-nodes');
export const createCareerNode = (data, pwd) => api.post('/career-nodes', data, authHeader(pwd));
export const updateCareerNode = (id, data, pwd) => api.put(`/career-nodes/${id}`, data, authHeader(pwd));
export const deleteCareerNode = (id, pwd) => api.delete(`/career-nodes/${id}`, authHeader(pwd));

export const getNotes = () => api.get('/notes');
export const getNoteBySlug = (slug) => api.get(`/notes/${slug}`);
export const createNote = (data, pwd) => api.post('/notes', data, authHeader(pwd));
export const updateNote = (id, data, pwd) => api.put(`/notes/${id}`, data, authHeader(pwd));
export const deleteNote = (id, pwd) => api.delete(`/notes/${id}`, authHeader(pwd));

export const getResume = () => api.get('/resume');

export const checkHealth = () => api.get('/health');

export const getUploadSignature = (params = {}, pwd) => api.post('/upload/sign', params, authHeader(pwd));

export const uploadDirectToCloudinary = async (file, signData, uploadOptions = {}) => {
  const fd = new FormData();
  fd.append('file', file);
  fd.append('api_key', signData.apiKey);
  fd.append('timestamp', signData.timestamp);
  fd.append('signature', signData.signature);
  if (signData.folder) fd.append('folder', signData.folder);

  const resourceType = signData.resourceType || (file.type?.startsWith('video/') ? 'video' : 'auto');
  const url = `https://api.cloudinary.com/v1_1/${signData.cloudName}/${resourceType}/upload`;

  const res = await axios.post(url, fd, {
    onUploadProgress: uploadOptions.onUploadProgress,
    signal: uploadOptions.signal,
  });

  return res.data;
};

export const uploadMedia = (formData, pwd, uploadOptions = {}) => api.post('/upload', formData, {
  headers: {
    'Content-Type': 'multipart/form-data',
    ...(pwd ? { 'x-admin-password': pwd } : {})
  },
  onUploadProgress: uploadOptions.onUploadProgress,
  signal: uploadOptions.signal,
});

export const uploadResumeFile = (formData, pwd, uploadOptions = {}) => api.post('/resume/upload', formData, {
  headers: {
    'Content-Type': 'multipart/form-data',
    ...(pwd ? { 'x-admin-password': pwd } : {})
  },
  onUploadProgress: uploadOptions.onUploadProgress,
  signal: uploadOptions.signal,
});

// Analytics API Endpoints
export const getAnalyticsDashboard = (period, pwd) => {
  const params = period ? { period } : {};
  return api.get('/analytics/dashboard', { params, ...authHeader(pwd) });
};
export const getAnalyticsOverview = (pwd) => api.get('/analytics/overview', authHeader(pwd));
export const getAnalyticsEngagement = (pwd) => api.get('/analytics/engagement', authHeader(pwd));
export const getAnalyticsTrafficSources = (pwd) => api.get('/analytics/traffic-sources', authHeader(pwd));
export const getAnalyticsRecruiterSignals = (pwd) => api.get('/analytics/recruiter-signals', authHeader(pwd));
export const getAnalyticsSessions = (pwd, limit = 30, page = 1) => api.get(`/analytics/sessions?limit=${limit}&page=${page}`, authHeader(pwd));
export const getAnalyticsRealtime = (pwd) => api.get('/analytics/realtime', authHeader(pwd));
export const exportAnalyticsCsv = (pwd, period) => {
  const token = sessionStorage.getItem('admin_token');
  const headers = {};
  if (pwd) headers['x-admin-password'] = pwd;
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const url = buildApiUrl(period ? `/analytics/export?period=${period}` : '/analytics/export');
  
  return axios.get(url, {
    headers,
    responseType: 'blob'
  });
};

// Workspace API Endpoints
export const getWorkspaceItems = () => api.get('/workspace');
export const getWorkspaceItemBySlug = async (category, slug) => {
  try {
    const res = await api.get(`/workspace/${category}/${slug}`);
    if (res.data && res.data.success && res.data.data) {
      return res;
    }
  } catch (err) {
    console.warn(`Direct workspace item fetch failed for /workspace/${category}/${slug}, falling back to list lookup...`, err?.message);
  }
  
  const allRes = await api.get('/workspace');
  const items = allRes.data?.data || [];
  const slugify = (t) => (t || '').toString().toLowerCase().trim().replace(/[\s\W-]+/g, '-').replace(/^-+|-+$/g, '');
  const found = items.find(i => 
    i.category === category && (i.slug === slug || slugify(i.name) === slug || i._id === slug)
  );

  if (!found) {
    const error = new Error('Workspace item not found');
    error.response = { data: { message: 'Workspace item not found' }, status: 404 };
    throw error;
  }

  return { data: { success: true, data: found } };
};
export const createWorkspaceItem = (data, pwd, uploadOptions = {}) => {
  const isFormData = typeof FormData !== 'undefined' && data instanceof FormData;
  return api.post('/workspace', data, {
    headers: {
      ...(isFormData ? { 'Content-Type': 'multipart/form-data' } : { 'Content-Type': 'application/json' }),
      ...(pwd ? { 'x-admin-password': pwd } : {})
    },
    onUploadProgress: uploadOptions.onUploadProgress,
    signal: uploadOptions.signal,
  });
};
export const updateWorkspaceItem = (id, data, pwd, uploadOptions = {}) => {
  const isFormData = typeof FormData !== 'undefined' && data instanceof FormData;
  return api.put(`/workspace/${id}`, data, {
    headers: {
      ...(isFormData ? { 'Content-Type': 'multipart/form-data' } : { 'Content-Type': 'application/json' }),
      ...(pwd ? { 'x-admin-password': pwd } : {})
    },
    onUploadProgress: uploadOptions.onUploadProgress,
    signal: uploadOptions.signal,
  });
};
export const deleteWorkspaceItem = (id, pwd) => api.delete(`/workspace/${id}`, authHeader(pwd));

// Admin Messages & Freelance Opportunities
export const getAdminMessages = (pwd) => api.get('/admin/messages', authHeader(pwd));
export const deleteAdminMessage = (id, pwd) => api.delete(`/admin/messages/${id}`, authHeader(pwd));
export const getAdminFreelance = (pwd) => api.get('/admin/freelance', authHeader(pwd));
export const deleteAdminFreelance = (id, pwd) => api.delete(`/admin/freelance/${id}`, authHeader(pwd));

export default api;
