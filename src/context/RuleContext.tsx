import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { PairingRule, StageEffectRule, StageLevelRule, RuleSet } from '../types';
import { initialRuleSet } from '../data/rules';

type RuleAction =
  | { type: 'SET_RULES'; payload: RuleSet }
  | { type: 'UPDATE_PAIRING_RULE'; payload: PairingRule }
  | { type: 'UPDATE_STAGE_EFFECT_RULE'; payload: StageEffectRule }
  | { type: 'UPDATE_STAGE_LEVEL_RULE'; payload: StageLevelRule }
  | { type: 'ADD_PAIRING_RULE'; payload: PairingRule }
  | { type: 'ADD_STAGE_EFFECT_RULE'; payload: StageEffectRule }
  | { type: 'ADD_STAGE_LEVEL_RULE'; payload: StageLevelRule }
  | { type: 'DELETE_PAIRING_RULE'; payload: string }
  | { type: 'DELETE_STAGE_EFFECT_RULE'; payload: string }
  | { type: 'DELETE_STAGE_LEVEL_RULE'; payload: string };

function ruleReducer(state: RuleSet, action: RuleAction): RuleSet {
  switch (action.type) {
    case 'SET_RULES':
      return action.payload;
    
    case 'UPDATE_PAIRING_RULE':
      return {
        ...state,
        pairingRules: state.pairingRules.map(rule =>
          rule.id === action.payload.id ? action.payload : rule
        ),
      };
    
    case 'UPDATE_STAGE_EFFECT_RULE':
      return {
        ...state,
        stageEffectRules: state.stageEffectRules.map(rule =>
          rule.id === action.payload.id ? action.payload : rule
        ),
      };
    
    case 'UPDATE_STAGE_LEVEL_RULE':
      return {
        ...state,
        stageLevelRules: state.stageLevelRules.map(rule =>
          rule.id === action.payload.id ? action.payload : rule
        ),
      };
    
    case 'ADD_PAIRING_RULE':
      return {
        ...state,
        pairingRules: [...state.pairingRules, action.payload],
      };
    
    case 'ADD_STAGE_EFFECT_RULE':
      return {
        ...state,
        stageEffectRules: [...state.stageEffectRules, action.payload],
      };
    
    case 'ADD_STAGE_LEVEL_RULE':
      return {
        ...state,
        stageLevelRules: [...state.stageLevelRules, action.payload],
      };
    
    case 'DELETE_PAIRING_RULE':
      return {
        ...state,
        pairingRules: state.pairingRules.filter(rule => rule.id !== action.payload),
      };
    
    case 'DELETE_STAGE_EFFECT_RULE':
      return {
        ...state,
        stageEffectRules: state.stageEffectRules.filter(rule => rule.id !== action.payload),
      };
    
    case 'DELETE_STAGE_LEVEL_RULE':
      return {
        ...state,
        stageLevelRules: state.stageLevelRules.filter(rule => rule.id !== action.payload),
      };
    
    default:
      return state;
  }
}

interface RuleContextType {
  rules: RuleSet;
  actions: {
    setRules: (rules: RuleSet) => void;
    updatePairingRule: (rule: PairingRule) => void;
    updateStageEffectRule: (rule: StageEffectRule) => void;
    updateStageLevelRule: (rule: StageLevelRule) => void;
    addPairingRule: (rule: PairingRule) => void;
    addStageEffectRule: (rule: StageEffectRule) => void;
    addStageLevelRule: (rule: StageLevelRule) => void;
    deletePairingRule: (id: string) => void;
    deleteStageEffectRule: (id: string) => void;
    deleteStageLevelRule: (id: string) => void;
  };
}

const RuleContext = createContext<RuleContextType | null>(null);

export function RuleProvider({ children }: { children: ReactNode }) {
  const [rules, dispatch] = useReducer(ruleReducer, initialRuleSet);

  const actions = {
    setRules: (rules: RuleSet) => dispatch({ type: 'SET_RULES', payload: rules }),
    updatePairingRule: (rule: PairingRule) => dispatch({ type: 'UPDATE_PAIRING_RULE', payload: rule }),
    updateStageEffectRule: (rule: StageEffectRule) => dispatch({ type: 'UPDATE_STAGE_EFFECT_RULE', payload: rule }),
    updateStageLevelRule: (rule: StageLevelRule) => dispatch({ type: 'UPDATE_STAGE_LEVEL_RULE', payload: rule }),
    addPairingRule: (rule: PairingRule) => dispatch({ type: 'ADD_PAIRING_RULE', payload: rule }),
    addStageEffectRule: (rule: StageEffectRule) => dispatch({ type: 'ADD_STAGE_EFFECT_RULE', payload: rule }),
    addStageLevelRule: (rule: StageLevelRule) => dispatch({ type: 'ADD_STAGE_LEVEL_RULE', payload: rule }),
    deletePairingRule: (id: string) => dispatch({ type: 'DELETE_PAIRING_RULE', payload: id }),
    deleteStageEffectRule: (id: string) => dispatch({ type: 'DELETE_STAGE_EFFECT_RULE', payload: id }),
    deleteStageLevelRule: (id: string) => dispatch({ type: 'DELETE_STAGE_LEVEL_RULE', payload: id }),
  };

  return (
    <RuleContext.Provider value={{ rules, actions }}>
      {children}
    </RuleContext.Provider>
  );
}

export function useRules() {
  const context = useContext(RuleContext);
  if (!context) {
    throw new Error('useRules must be used within a RuleProvider');
  }
  return context;
}
