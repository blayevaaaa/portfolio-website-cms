import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { defaultData, STORAGE_KEY } from '../data/defaultData';

const AppContext = createContext(null);

function loadStoredData() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        ...defaultData,
        ...parsed,
        profile: { ...defaultData.profile, ...(parsed.profile || {}) },
        home: { ...defaultData.home, ...(parsed.home || {}) },
        about: { ...defaultData.about, ...(parsed.about || {}) },
        contact: { ...defaultData.contact, ...(parsed.contact || {}) },
        cv: { ...defaultData.cv, ...(parsed.cv || {}) },
      };
    }
  } catch {
    /* use defaults */
  }
  return { ...defaultData };
}

function persistData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function AppProvider({ children }) {
  const [data, setData] = useState(() => {
    const loaded = loadStoredData();
    if (!localStorage.getItem(STORAGE_KEY)) {
      persistData(loaded);
    }
    return loaded;
  });

  useEffect(() => {
    persistData(data);
  }, [data]);

  const setTheme = useCallback((theme) => {
    setData((prev) => ({ ...prev, theme }));
    document.documentElement.setAttribute('data-theme', theme);
  }, []);

  const updateProfile = useCallback((updates) => {
    setData((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...(updates.profile || {}) },
      home: { ...prev.home, ...(updates.home || {}) },
      about: { ...prev.about, ...(updates.about || {}) },
      contact: { ...prev.contact, ...(updates.contact || {}) },
      cv: { ...prev.cv, ...(updates.cv || {}) },
    }));
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', data.theme);
  }, [data.theme]);

  /* Projects CRUD */
  const addProject = useCallback((project) => {
    setData((prev) => ({
      ...prev,
      projects: [...prev.projects, { ...project, id: crypto.randomUUID() }],
    }));
  }, []);

  const updateProject = useCallback((id, updates) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    }));
  }, []);

  const deleteProject = useCallback((id) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  }, []);

  /* Blog CRUD */
  const addBlogPost = useCallback((post) => {
    setData((prev) => ({
      ...prev,
      blogPosts: [...prev.blogPosts, { ...post, id: crypto.randomUUID() }],
    }));
  }, []);

  const updateBlogPost = useCallback((id, updates) => {
    setData((prev) => ({
      ...prev,
      blogPosts: prev.blogPosts.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    }));
  }, []);

  const deleteBlogPost = useCallback((id) => {
    setData((prev) => ({
      ...prev,
      blogPosts: prev.blogPosts.filter((p) => p.id !== id),
    }));
  }, []);

  /* Skills CRUD */
  const addSkill = useCallback((skill) => {
    setData((prev) => ({
      ...prev,
      skills: [...prev.skills, { ...skill, id: crypto.randomUUID() }],
    }));
  }, []);

  const updateSkill = useCallback((id, updates) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.map((s) => (s.id === id ? { ...s, ...updates } : s)),
    }));
  }, []);

  const deleteSkill = useCallback((id) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== id),
    }));
  }, []);

  /* Messages */
  const addMessage = useCallback((message) => {
    setData((prev) => ({
      ...prev,
      messages: [
        ...prev.messages,
        { ...message, id: crypto.randomUUID(), date: new Date().toISOString() },
      ],
    }));
  }, []);

  const deleteMessage = useCallback((id) => {
    setData((prev) => ({
      ...prev,
      messages: prev.messages.filter((m) => m.id !== id),
    }));
  }, []);

  const value = {
    profile: data.profile,
    home: data.home,
    about: data.about,
    contact: data.contact,
    cv: data.cv,
    projects: data.projects,
    blogPosts: data.blogPosts,
    skills: data.skills,
    messages: data.messages,
    theme: data.theme,
    setTheme,
    updateProfile,
    addProject,
    updateProject,
    deleteProject,
    addBlogPost,
    updateBlogPost,
    deleteBlogPost,
    addSkill,
    updateSkill,
    deleteSkill,
    addMessage,
    deleteMessage,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}
