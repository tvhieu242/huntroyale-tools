import { Hero, RuleSet } from '../types';

const STORAGE_KEYS = {
  HEROES: 'hunt-royale-heroes',
  RULES: 'hunt-royale-rules',
  SELECTED_HEROES: 'hunt-royale-selected-heroes',
} as const;

export function saveHeroes(heroes: Hero[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.HEROES, JSON.stringify(heroes));
  } catch (error) {
    console.error('Failed to save heroes to localStorage:', error);
  }
}

export function loadHeroes(): Hero[] | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.HEROES);
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    console.error('Failed to load heroes from localStorage:', error);
    return null;
  }
}

export function saveRules(rules: RuleSet): void {
  try {
    localStorage.setItem(STORAGE_KEYS.RULES, JSON.stringify(rules));
  } catch (error) {
    console.error('Failed to save rules to localStorage:', error);
  }
}

export function loadRules(): RuleSet | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.RULES);
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    console.error('Failed to load rules from localStorage:', error);
    return null;
  }
}

export function saveSelectedHeroes(selectedHeroes: { player1: Hero[]; player2: Hero[] }): void {
  try {
    localStorage.setItem(STORAGE_KEYS.SELECTED_HEROES, JSON.stringify(selectedHeroes));
  } catch (error) {
    console.error('Failed to save selected heroes to localStorage:', error);
  }
}

export function loadSelectedHeroes(): { player1: Hero[]; player2: Hero[] } | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.SELECTED_HEROES);
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    console.error('Failed to load selected heroes from localStorage:', error);
    return null;
  }
}

export function exportData(): string {
  const heroes = loadHeroes();
  const rules = loadRules();
  const selectedHeroes = loadSelectedHeroes();

  const data = {
    heroes,
    rules,
    selectedHeroes,
    exportedAt: new Date().toISOString(),
  };

  return JSON.stringify(data, null, 2);
}

export function importData(jsonString: string): { success: boolean; error?: string } {
  try {
    const data = JSON.parse(jsonString);
    
    if (data.heroes) {
      saveHeroes(data.heroes);
    }
    
    if (data.rules) {
      saveRules(data.rules);
    }
    
    if (data.selectedHeroes) {
      saveSelectedHeroes(data.selectedHeroes);
    }

    return { success: true };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}
