import { Project } from '@/types';
import { INITIAL_PROJECTS } from '@/data/seedData';
import { getFromLocalStorage, saveToLocalStorage, STORAGE_KEYS } from './storage/localStorage';

export class ProjectService {
  static getAll(): Project[] {
    const projects = getFromLocalStorage<Project[]>(STORAGE_KEYS.PROJECTS, []);
    if (!projects || projects.length === 0) {
      saveToLocalStorage(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
      return INITIAL_PROJECTS;
    }
    return projects;
  }

  static getPublished(): Project[] {
    return this.getAll().filter((p) => p.isPublished);
  }

  static getFeatured(): Project[] {
    return this.getPublished().filter((p) => p.isFeatured);
  }

  static getById(id: string): Project | null {
    const projects = this.getAll();
    return projects.find((p) => p.id === id) || null;
  }

  static getBySlug(slug: string): Project | null {
    const projects = this.getAll();
    return projects.find((p) => p.slug === slug) || null;
  }

  static create(projectData: Omit<Project, 'id' | 'createdAt' | 'updatedAt' | 'slug'> & { slug?: string }): Project {
    const projects = this.getAll();
    const now = new Date().toISOString();
    const slug = projectData.slug || projectData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const newProject: Project = {
      ...projectData,
      id: 'proj-' + Date.now(),
      slug,
      createdAt: now,
      updatedAt: now,
    };

    projects.unshift(newProject);
    saveToLocalStorage(STORAGE_KEYS.PROJECTS, projects);
    return newProject;
  }

  static update(id: string, updates: Partial<Project>): Project | null {
    const projects = this.getAll();
    const index = projects.findIndex((p) => p.id === id);
    if (index === -1) return null;

    const updated: Project = {
      ...projects[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    projects[index] = updated;
    saveToLocalStorage(STORAGE_KEYS.PROJECTS, projects);
    return updated;
  }

  static delete(id: string): boolean {
    const projects = this.getAll();
    const filtered = projects.filter((p) => p.id !== id);
    if (filtered.length === projects.length) return false;
    saveToLocalStorage(STORAGE_KEYS.PROJECTS, filtered);
    return true;
  }

  static resetToDefault(): Project[] {
    saveToLocalStorage(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
    return INITIAL_PROJECTS;
  }
}
