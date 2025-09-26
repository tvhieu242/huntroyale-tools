import { Hero, HeroType } from '../types';
import { expandedHeroes } from './expandedHeroes';

// Use the expanded hero dataset for a more realistic experience
export const initialHeroes: Hero[] = expandedHeroes;

export const heroTypes: HeroType[] = ['damage', 'support', 'stacking', 'poison', 'fire', 'reflection'];
