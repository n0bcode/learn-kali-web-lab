export interface UserProgress {
    completedTools: string[];
    completedLabs: string[];
    completedModules: string[];
}

const PROGRESS_KEY = 'kali_web_lab_progress';

export const getProgress = (): UserProgress => {
    const data = localStorage.getItem(PROGRESS_KEY);
    if (data) {
        try {
            return JSON.parse(data);
        } catch (e) {
            console.error('Failed to parse progress', e);
        }
    }
    return {
        completedTools: [],
        completedLabs: [],
        completedModules: [],
    };
};

export const saveProgress = (progress: UserProgress) => {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
};

export const markToolCompleted = (toolName: string) => {
    const p = getProgress();
    if (!p.completedTools.includes(toolName)) {
        p.completedTools.push(toolName);
        saveProgress(p);
        import('react-hot-toast').then((toast) => {
            toast.default.success(`Tool "${toolName}" marked as learned!`);
        });
    }
};

export const markLabCompleted = (labId: string) => {
    const p = getProgress();
    if (!p.completedLabs.includes(labId)) {
        p.completedLabs.push(labId);
        saveProgress(p);
        import('react-hot-toast').then((toast) => {
            toast.default.success('Lab completed! Great job!');
        });
    }
};

export const markModuleCompleted = (moduleId: string) => {
    const p = getProgress();
    if (!p.completedModules.includes(moduleId)) {
        p.completedModules.push(moduleId);
        saveProgress(p);
    }
};
