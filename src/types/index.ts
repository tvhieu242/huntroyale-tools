export type HeroType = 'damage' | 'support' | 'stacking' | 'poison' | 'fire' | 'reflection';

export type StageEffect = 'poison' | 'fire' | 'earth_damage' | 'none';

export interface HeroBenchmarks {
  stacking: number;      // 1-10
  reflection: number;    // 1-10
  poison: number;        // 1-10
  fire: number;          // 1-10
  damage: number;        // 1-10
  support: number;       // 1-10
}

export interface Hero {
  id: string;
  name: string;
  type: HeroType;
  benchmarks: HeroBenchmarks;
  image?: string;
}

export interface PairingRule {
  id: string;
  heroType1: HeroType;
  heroType2: HeroType;
  priorityScore: number;
}

export interface StageEffectRule {
  id: string;
  stageEffect: StageEffect;
  heroType: HeroType;
  priorityScore: number;
}

export interface StageLevelRule {
  id: string;
  stageLevel: number;
  heroType: HeroType;
  priorityScore: number;
}

export interface BattleStage {
  id: number;
  effect: StageEffect;
  player1Heroes: Hero[];
  player2Heroes: Hero[];
}

export interface PairingRecommendation {
  hero1: Hero;
  hero2: Hero;
  score: number;
  reasons: string[];
}

export interface TeamComposition {
  player1: Hero[];
  player2: Hero[];
}

export interface RuleSet {
  pairingRules: PairingRule[];
  stageEffectRules: StageEffectRule[];
  stageLevelRules: StageLevelRule[];
}
