"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { seedContent, type SiteContent, type Project } from "./content";

interface ContentState {
  content: SiteContent;
  hydrated: boolean;
  markHydrated: () => void;

  // ---- section editors ----
  setHero: (hero: Partial<SiteContent["hero"]>) => void;
  setAbout: (about: Partial<SiteContent["about"]>) => void;
  setContact: (contact: Partial<SiteContent["contact"]>) => void;
  setSkills: (skills: SiteContent["skills"]) => void;

  // ---- project editors ----
  upsertProject: (project: Project) => void;
  deleteProject: (slug: string) => void;
  moveProject: (slug: string, dir: -1 | 1) => void;

  // ---- whole-model ----
  importContent: (content: SiteContent) => void;
  resetAll: () => void;
}

const STORAGE_KEY = "aroub-portfolio-content-v1";

export const useContentStore = create<ContentState>()(
  persist(
    (set, get) => ({
      content: seedContent,
      hydrated: false,
      markHydrated: () => set({ hydrated: true }),

      setHero: (hero) =>
        set((s) => ({ content: { ...s.content, hero: { ...s.content.hero, ...hero } } })),
      setAbout: (about) =>
        set((s) => ({ content: { ...s.content, about: { ...s.content.about, ...about } } })),
      setContact: (contact) =>
        set((s) => ({ content: { ...s.content, contact: { ...s.content.contact, ...contact } } })),
      setSkills: (skills) => set((s) => ({ content: { ...s.content, skills } })),

      upsertProject: (project) =>
        set((s) => {
          const idx = s.content.projects.findIndex((p) => p.slug === project.slug);
          const projects = [...s.content.projects];
          if (idx >= 0) projects[idx] = project;
          else projects.push(project);
          return { content: { ...s.content, projects } };
        }),

      deleteProject: (slug) =>
        set((s) => ({
          content: { ...s.content, projects: s.content.projects.filter((p) => p.slug !== slug) },
        })),

      moveProject: (slug, dir) =>
        set((s) => {
          const projects = [...s.content.projects];
          const i = projects.findIndex((p) => p.slug === slug);
          const j = i + dir;
          if (i < 0 || j < 0 || j >= projects.length) return {};
          [projects[i], projects[j]] = [projects[j], projects[i]];
          return { content: { ...s.content, projects } };
        }),

      importContent: (content) => set({ content }),
      resetAll: () => set({ content: seedContent }),
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true, // we rehydrate manually after mount to avoid SSR mismatch
      partialize: (s) => ({ content: s.content }),
    }
  )
);
