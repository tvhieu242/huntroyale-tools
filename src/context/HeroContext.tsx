import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Hero } from '../types';
import { initialHeroes } from '../data/heroes';

interface HeroState {
  heroes: Hero[];
  selectedHeroes: {
    player1: Hero[];
    player2: Hero[];
  };
}

type HeroAction =
  | { type: 'SET_HEROES'; payload: Hero[] }
  | { type: 'ADD_HERO'; payload: Hero }
  | { type: 'UPDATE_HERO'; payload: Hero }
  | { type: 'DELETE_HERO'; payload: string }
  | { type: 'SELECT_HERO'; payload: { player: 'player1' | 'player2'; hero: Hero } }
  | { type: 'REMOVE_SELECTED_HERO'; payload: { player: 'player1' | 'player2'; heroId: string } }
  | { type: 'CLEAR_SELECTED_HEROES'; payload: 'player1' | 'player2' | 'both' };

const initialState: HeroState = {
  heroes: initialHeroes,
  selectedHeroes: {
    player1: [],
    player2: [],
  },
};

function heroReducer(state: HeroState, action: HeroAction): HeroState {
  switch (action.type) {
    case 'SET_HEROES':
      return { ...state, heroes: action.payload };
    
    case 'ADD_HERO':
      return { ...state, heroes: [...state.heroes, action.payload] };
    
    case 'UPDATE_HERO':
      return {
        ...state,
        heroes: state.heroes.map(hero =>
          hero.id === action.payload.id ? action.payload : hero
        ),
      };
    
    case 'DELETE_HERO':
      return {
        ...state,
        heroes: state.heroes.filter(hero => hero.id !== action.payload),
        selectedHeroes: {
          player1: state.selectedHeroes.player1.filter(hero => hero.id !== action.payload),
          player2: state.selectedHeroes.player2.filter(hero => hero.id !== action.payload),
        },
      };
    
    case 'SELECT_HERO':
      const { player, hero } = action.payload;
      const currentSelection = state.selectedHeroes[player];
      
      // Don't add if already selected or if already have 10 heroes
      if (currentSelection.some(h => h.id === hero.id) || currentSelection.length >= 10) {
        return state;
      }
      
      return {
        ...state,
        selectedHeroes: {
          ...state.selectedHeroes,
          [player]: [...currentSelection, hero],
        },
      };
    
    case 'REMOVE_SELECTED_HERO':
      return {
        ...state,
        selectedHeroes: {
          ...state.selectedHeroes,
          [action.payload.player]: state.selectedHeroes[action.payload.player].filter(
            hero => hero.id !== action.payload.heroId
          ),
        },
      };
    
    case 'CLEAR_SELECTED_HEROES':
      if (action.payload === 'both') {
        return { ...state, selectedHeroes: { player1: [], player2: [] } };
      }
      return {
        ...state,
        selectedHeroes: {
          ...state.selectedHeroes,
          [action.payload]: [],
        },
      };
    
    default:
      return state;
  }
}

interface HeroContextType {
  state: HeroState;
  actions: {
    setHeroes: (heroes: Hero[]) => void;
    addHero: (hero: Hero) => void;
    updateHero: (hero: Hero) => void;
    deleteHero: (heroId: string) => void;
    selectHero: (player: 'player1' | 'player2', hero: Hero) => void;
    removeSelectedHero: (player: 'player1' | 'player2', heroId: string) => void;
    clearSelectedHeroes: (player: 'player1' | 'player2' | 'both') => void;
  };
}

const HeroContext = createContext<HeroContextType | null>(null);

export function HeroProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(heroReducer, initialState);

  const actions = {
    setHeroes: (heroes: Hero[]) => dispatch({ type: 'SET_HEROES', payload: heroes }),
    addHero: (hero: Hero) => dispatch({ type: 'ADD_HERO', payload: hero }),
    updateHero: (hero: Hero) => dispatch({ type: 'UPDATE_HERO', payload: hero }),
    deleteHero: (heroId: string) => dispatch({ type: 'DELETE_HERO', payload: heroId }),
    selectHero: (player: 'player1' | 'player2', hero: Hero) =>
      dispatch({ type: 'SELECT_HERO', payload: { player, hero } }),
    removeSelectedHero: (player: 'player1' | 'player2', heroId: string) =>
      dispatch({ type: 'REMOVE_SELECTED_HERO', payload: { player, heroId } }),
    clearSelectedHeroes: (player: 'player1' | 'player2' | 'both') =>
      dispatch({ type: 'CLEAR_SELECTED_HEROES', payload: player }),
  };

  return (
    <HeroContext.Provider value={{ state, actions }}>
      {children}
    </HeroContext.Provider>
  );
}

export function useHero() {
  const context = useContext(HeroContext);
  if (!context) {
    throw new Error('useHero must be used within a HeroProvider');
  }
  return context;
}
