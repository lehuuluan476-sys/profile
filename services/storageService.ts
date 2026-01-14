
import { Database, LinkItem, UserProfile } from '../types';
import { DEFAULT_DB, STORAGE_KEY } from '../constants';

export const storageService = {
  getDB: (): Database => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DB));
      return DEFAULT_DB;
    }
    return JSON.parse(data);
  },

  updateProfile: (profile: UserProfile): void => {
    const db = storageService.getDB();
    db.profile = profile;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  },

  updateLinks: (links: LinkItem[]): void => {
    const db = storageService.getDB();
    db.links = links;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  },

  incrementClick: (linkId: string): void => {
    const db = storageService.getDB();
    db.links = db.links.map(link => 
      link.id === linkId ? { ...link, clickCount: link.clickCount + 1 } : link
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  }
};
