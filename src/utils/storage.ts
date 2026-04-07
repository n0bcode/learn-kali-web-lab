export interface UserProgress {
  favorites: string[];
  mastered: string[];
  notes: Record<string, string>;
}

const STORAGE_KEY = 'kali_web_lab_tools_progress';

export function getToolsProgress(): UserProgress {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    try {
      return JSON.parse(data);
    } catch (e) {
      console.error('Error parsing tools progress:', e);
    }
  }
  return { favorites: [], mastered: [], notes: {} };
}

export function saveToolsProgress(progress: UserProgress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function toggleFavorite(toolId: string): boolean {
  const progress = getToolsProgress();
  const isFavorite = progress.favorites.includes(toolId);
  
  if (isFavorite) {
    progress.favorites = progress.favorites.filter(id => id !== toolId);
  } else {
    progress.favorites.push(toolId);
  }
  
  saveToolsProgress(progress);
  return !isFavorite;
}

export function toggleMastered(toolId: string): boolean {
  const progress = getToolsProgress();
  const isMastered = progress.mastered.includes(toolId);
  
  if (isMastered) {
    progress.mastered = progress.mastered.filter(id => id !== toolId);
  } else {
    progress.mastered.push(toolId);
  }
  
  saveToolsProgress(progress);
  return !isMastered;
}

export function saveNote(toolId: string, note: string) {
  const progress = getToolsProgress();
  progress.notes[toolId] = note;
  saveToolsProgress(progress);
}

export function getNote(toolId: string): string {
  const progress = getToolsProgress();
  return progress.notes[toolId] || '';
}
