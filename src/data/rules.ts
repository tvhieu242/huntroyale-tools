import { PairingRule, StageEffectRule, StageLevelRule, RuleSet } from '../types';

export const initialPairingRules: PairingRule[] = [
  { id: '1', heroType1: 'damage', heroType2: 'support', priorityScore: 10 },
  { id: '2', heroType1: 'damage', heroType2: 'stacking', priorityScore: 9 },
  { id: '3', heroType1: 'damage', heroType2: 'poison', priorityScore: 5 },
  { id: '4', heroType1: 'damage', heroType2: 'fire', priorityScore: 5 },
  { id: '5', heroType1: 'reflection', heroType2: 'support', priorityScore: 9 },
  { id: '6', heroType1: 'reflection', heroType2: 'stacking', priorityScore: 10 },
  { id: '7', heroType1: 'reflection', heroType2: 'poison', priorityScore: 5 },
  { id: '8', heroType1: 'reflection', heroType2: 'fire', priorityScore: 5 },
];

export const initialStageEffectRules: StageEffectRule[] = [
  { id: '1', stageEffect: 'poison', heroType: 'damage', priorityScore: 10 },
  { id: '2', stageEffect: 'poison', heroType: 'reflection', priorityScore: 10 },
  { id: '3', stageEffect: 'fire', heroType: 'damage', priorityScore: 10 },
  { id: '4', stageEffect: 'fire', heroType: 'reflection', priorityScore: 10 },
  { id: '5', stageEffect: 'earth_damage', heroType: 'damage', priorityScore: 10 },
  { id: '6', stageEffect: 'earth_damage', heroType: 'reflection', priorityScore: 0 },
];

export const initialStageLevelRules: StageLevelRule[] = [
  { id: '1', stageLevel: 1, heroType: 'damage', priorityScore: 2 },
  { id: '2', stageLevel: 1, heroType: 'reflection', priorityScore: 2 },
  { id: '3', stageLevel: 2, heroType: 'damage', priorityScore: 2 },
  { id: '4', stageLevel: 2, heroType: 'reflection', priorityScore: 3 },
  { id: '5', stageLevel: 3, heroType: 'damage', priorityScore: 2 },
  { id: '6', stageLevel: 3, heroType: 'reflection', priorityScore: 4 },
  { id: '7', stageLevel: 4, heroType: 'damage', priorityScore: 2 },
  { id: '8', stageLevel: 4, heroType: 'reflection', priorityScore: 5 },
  { id: '9', stageLevel: 5, heroType: 'damage', priorityScore: 2 },
  { id: '10', stageLevel: 5, heroType: 'reflection', priorityScore: 6 },
  { id: '11', stageLevel: 6, heroType: 'damage', priorityScore: 2 },
  { id: '12', stageLevel: 6, heroType: 'reflection', priorityScore: 7 },
  { id: '13', stageLevel: 7, heroType: 'damage', priorityScore: 2 },
  { id: '14', stageLevel: 7, heroType: 'reflection', priorityScore: 8 },
];

export const initialRuleSet: RuleSet = {
  pairingRules: initialPairingRules,
  stageEffectRules: initialStageEffectRules,
  stageLevelRules: initialStageLevelRules,
};
