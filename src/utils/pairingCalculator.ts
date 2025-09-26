import { Hero, PairingRecommendation, StageEffect, RuleSet } from '../types';

export interface PairingCalculatorOptions {
  stageLevel: number;
  stageEffect: StageEffect;
  rules: RuleSet;
}

export function calculatePairingScore(
  hero1: Hero,
  hero2: Hero,
  options: PairingCalculatorOptions
): { score: number; reasons: string[] } {
  const { stageLevel, stageEffect, rules } = options;
  let totalScore = 0;
  const reasons: string[] = [];

  // Base pairing rule score
  const pairingRule = rules.pairingRules.find(
    rule =>
      (rule.heroType1 === hero1.type && rule.heroType2 === hero2.type) ||
      (rule.heroType1 === hero2.type && rule.heroType2 === hero1.type)
  );

  if (pairingRule) {
    totalScore += pairingRule.priorityScore;
    reasons.push(`${hero1.type} + ${hero2.type} pairing bonus: +${pairingRule.priorityScore}`);
  }

  // Stage effect bonus for each hero
  rules.stageEffectRules.forEach(rule => {
    if (rule.stageEffect === stageEffect) {
      if (rule.heroType === hero1.type) {
        totalScore += rule.priorityScore;
        reasons.push(`${hero1.name} matches ${stageEffect} effect: +${rule.priorityScore}`);
      }
      if (rule.heroType === hero2.type) {
        totalScore += rule.priorityScore;
        reasons.push(`${hero2.name} matches ${stageEffect} effect: +${rule.priorityScore}`);
      }
    }
  });

  // Stage level bonus for each hero
  rules.stageLevelRules.forEach(rule => {
    if (rule.stageLevel === stageLevel) {
      if (rule.heroType === hero1.type) {
        totalScore += rule.priorityScore;
        reasons.push(`${hero1.name} stage ${stageLevel} bonus: +${rule.priorityScore}`);
      }
      if (rule.heroType === hero2.type) {
        totalScore += rule.priorityScore;
        reasons.push(`${hero2.name} stage ${stageLevel} bonus: +${rule.priorityScore}`);
      }
    }
  });

  // Benchmark synergy bonus
  const benchmarkSynergy = calculateBenchmarkSynergy(hero1, hero2, stageEffect);
  if (benchmarkSynergy > 0) {
    totalScore += benchmarkSynergy;
    reasons.push(`Benchmark synergy bonus: +${benchmarkSynergy}`);
  }

  return { score: totalScore, reasons };
}

function calculateBenchmarkSynergy(hero1: Hero, hero2: Hero, stageEffect: StageEffect): number {
  let synergyBonus = 0;
  
  // Effect-specific benchmark bonuses
  switch (stageEffect) {
    case 'poison':
      synergyBonus += Math.max(hero1.benchmarks.poison, hero2.benchmarks.poison) * 0.5;
      break;
    case 'fire':
      synergyBonus += Math.max(hero1.benchmarks.fire, hero2.benchmarks.fire) * 0.5;
      break;
    case 'earth_damage':
      synergyBonus += (hero1.benchmarks.damage + hero2.benchmarks.damage) * 0.3;
      break;
    default:
      break;
  }

  // General synergy: complementary skills
  if (hero1.benchmarks.support > 7 && hero2.benchmarks.damage > 7) {
    synergyBonus += 2;
  }
  if (hero1.benchmarks.damage > 7 && hero2.benchmarks.support > 7) {
    synergyBonus += 2;
  }

  return Math.round(synergyBonus);
}

export function generatePairingRecommendations(
  player1Heroes: Hero[],
  player2Heroes: Hero[],
  options: PairingCalculatorOptions,
  maxRecommendations: number = 10
): PairingRecommendation[] {
  const recommendations: PairingRecommendation[] = [];

  // Generate all possible pairings
  player1Heroes.forEach(hero1 => {
    player2Heroes.forEach(hero2 => {
      const { score, reasons } = calculatePairingScore(hero1, hero2, options);
      recommendations.push({
        hero1,
        hero2,
        score,
        reasons,
      });
    });
  });

  // Sort by score (descending) and return top recommendations
  return recommendations
    .sort((a, b) => b.score - a.score)
    .slice(0, maxRecommendations);
}

export function validateTeamComposition(heroes: Hero[]): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (heroes.length !== 10) {
    errors.push(`Team must have exactly 10 heroes (currently has ${heroes.length})`);
  }

  // Check for duplicate heroes
  const heroIds = heroes.map(h => h.id);
  const duplicates = heroIds.filter((id, index) => heroIds.indexOf(id) !== index);
  if (duplicates.length > 0) {
    errors.push('Team contains duplicate heroes');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
