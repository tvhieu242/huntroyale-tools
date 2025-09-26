import React, { useState } from 'react';
import { Users, Target, Zap, AlertCircle } from 'lucide-react';
import { useHero } from '../context/HeroContext';
import { useRules } from '../context/RuleContext';
import { Hero, StageEffect, PairingRecommendation } from '../types';
import { generatePairingRecommendations, validateTeamComposition } from '../utils/pairingCalculator';
import Button from '../components/ui/Button';
import Select from '../components/ui/Select';

export default function Battle() {
  const { state: heroState, actions: heroActions } = useHero();
  const { rules } = useRules();
  const [currentStage, setCurrentStage] = useState<number>(1);
  const [stageEffect, setStageEffect] = useState<StageEffect>('none');
  const [recommendations, setRecommendations] = useState<PairingRecommendation[]>([]);
  const [showHeroSelector, setShowHeroSelector] = useState<'player1' | 'player2' | null>(null);

  const stageOptions = Array.from({ length: 7 }, (_, i) => ({
    value: i + 1,
    label: `Stage ${i + 1}`
  }));

  const effectOptions = [
    { value: 'none', label: 'No Effect' },
    { value: 'poison', label: 'Poison' },
    { value: 'fire', label: 'Fire' },
    { value: 'earth_damage', label: 'Earth Damage' },
  ];

  const generateRecommendations = () => {
    if (heroState.selectedHeroes.player1.length === 0 || heroState.selectedHeroes.player2.length === 0) {
      return;
    }

    const newRecommendations = generatePairingRecommendations(
      heroState.selectedHeroes.player1,
      heroState.selectedHeroes.player2,
      {
        stageLevel: currentStage,
        stageEffect,
        rules,
      },
      15
    );

    setRecommendations(newRecommendations);
  };

  const player1Validation = validateTeamComposition(heroState.selectedHeroes.player1);
  const player2Validation = validateTeamComposition(heroState.selectedHeroes.player2);

  return (
    <div>
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-semibold text-gray-900">Battle Planning</h1>
          <p className="mt-2 text-sm text-gray-700">
            Select heroes for each player and get strategic pairing recommendations based on stage conditions.
          </p>
        </div>
      </div>

      {/* Stage Configuration */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Select
          label="Current Stage"
          options={stageOptions}
          value={currentStage}
          onChange={(e) => setCurrentStage(parseInt(e.target.value))}
        />
        <Select
          label="Stage Effect"
          options={effectOptions}
          value={stageEffect}
          onChange={(e) => setStageEffect(e.target.value as StageEffect)}
        />
        <div className="flex items-end">
          <Button onClick={generateRecommendations} className="w-full">
            <Target className="h-4 w-4 mr-2" />
            Generate Recommendations
          </Button>
        </div>
      </div>

      {/* Team Selection */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Player 1 Team */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Player 1 Team</h3>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShowHeroSelector('player1')}
            >
              <Users className="h-4 w-4 mr-2" />
              Select Heroes
            </Button>
          </div>
          
          <TeamDisplay
            heroes={heroState.selectedHeroes.player1}
            validation={player1Validation}
            onRemoveHero={(heroId) => heroActions.removeSelectedHero('player1', heroId)}
            onClearAll={() => heroActions.clearSelectedHeroes('player1')}
          />
        </div>

        {/* Player 2 Team */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Player 2 Team</h3>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShowHeroSelector('player2')}
            >
              <Users className="h-4 w-4 mr-2" />
              Select Heroes
            </Button>
          </div>
          
          <TeamDisplay
            heroes={heroState.selectedHeroes.player2}
            validation={player2Validation}
            onRemoveHero={(heroId) => heroActions.removeSelectedHero('player2', heroId)}
            onClearAll={() => heroActions.clearSelectedHeroes('player2')}
          />
        </div>
      </div>

      {/* Pairing Recommendations */}
      {recommendations.length > 0 && (
        <div className="mt-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Pairing Recommendations for Stage {currentStage}
            {stageEffect !== 'none' && (
              <span className="ml-2 text-sm text-gray-500">
                ({stageEffect.replace('_', ' ')} effect)
              </span>
            )}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {recommendations.slice(0, 9).map((rec, index) => (
              <RecommendationCard key={index} recommendation={rec} rank={index + 1} />
            ))}
          </div>
        </div>
      )}

      {/* Hero Selector Modal */}
      {showHeroSelector && (
        <HeroSelectorModal
          player={showHeroSelector}
          availableHeroes={heroState.heroes}
          selectedHeroes={heroState.selectedHeroes[showHeroSelector]}
          onSelectHero={(hero) => heroActions.selectHero(showHeroSelector, hero)}
          onRemoveHero={(heroId) => heroActions.removeSelectedHero(showHeroSelector, heroId)}
          onClose={() => setShowHeroSelector(null)}
        />
      )}
    </div>
  );
}

interface TeamDisplayProps {
  heroes: Hero[];
  validation: { valid: boolean; errors: string[] };
  onRemoveHero: (heroId: string) => void;
  onClearAll: () => void;
}

function TeamDisplay({ heroes, validation, onRemoveHero, onClearAll }: TeamDisplayProps) {
  return (
    <div>
      {!validation.valid && (
        <div className="mb-4 p-3 bg-yellow-50 rounded-md">
          <div className="flex">
            <AlertCircle className="h-5 w-5 text-yellow-400" />
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">Team Issues:</h3>
              <ul className="mt-2 text-sm text-yellow-700 list-disc list-inside">
                {validation.errors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {heroes.map((hero) => (
          <div
            key={hero.id}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-md"
          >
            <div>
              <div className="font-medium text-gray-900">{hero.name}</div>
              <div className="text-sm text-gray-500 capitalize">{hero.type}</div>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onRemoveHero(hero.id)}
            >
              Remove
            </Button>
          </div>
        ))}
        
        {heroes.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No heroes selected
          </div>
        )}
        
        {heroes.length > 0 && (
          <div className="pt-2">
            <Button variant="secondary" size="sm" onClick={onClearAll}>
              Clear All
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

interface RecommendationCardProps {
  recommendation: PairingRecommendation;
  rank: number;
}

function RecommendationCard({ recommendation, rank }: RecommendationCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 20) return 'text-green-600 bg-green-50';
    if (score >= 15) return 'text-yellow-600 bg-yellow-50';
    if (score >= 10) return 'text-orange-600 bg-orange-50';
    return 'text-red-600 bg-red-50';
  };

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary-100 text-primary-800 text-xs font-medium">
            {rank}
          </span>
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getScoreColor(recommendation.score)}`}>
            Score: {recommendation.score}
          </span>
        </div>
        <Zap className="h-4 w-4 text-primary-600" />
      </div>

      <div className="space-y-2 mb-3">
        <div className="flex items-center space-x-2">
          <span className="font-medium text-gray-900">{recommendation.hero1.name}</span>
          <span className="text-sm text-gray-500">({recommendation.hero1.type})</span>
        </div>
        <div className="text-center text-gray-400 text-sm">vs</div>
        <div className="flex items-center space-x-2">
          <span className="font-medium text-gray-900">{recommendation.hero2.name}</span>
          <span className="text-sm text-gray-500">({recommendation.hero2.type})</span>
        </div>
      </div>

      {recommendation.reasons.length > 0 && (
        <div className="border-t pt-3">
          <div className="text-xs text-gray-600 space-y-1">
            {recommendation.reasons.slice(0, 3).map((reason, index) => (
              <div key={index} className="flex items-start">
                <span className="text-primary-600 mr-1">•</span>
                <span>{reason}</span>
              </div>
            ))}
            {recommendation.reasons.length > 3 && (
              <div className="text-gray-400">
                +{recommendation.reasons.length - 3} more bonuses...
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

interface HeroSelectorModalProps {
  player: 'player1' | 'player2';
  availableHeroes: Hero[];
  selectedHeroes: Hero[];
  onSelectHero: (hero: Hero) => void;
  onRemoveHero: (heroId: string) => void;
  onClose: () => void;
}

function HeroSelectorModal({
  player,
  availableHeroes,
  selectedHeroes,
  onSelectHero,
  onRemoveHero,
  onClose,
}: HeroSelectorModalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredHeroes = availableHeroes.filter(hero =>
    hero.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isSelected = (heroId: string) => selectedHeroes.some(h => h.id === heroId);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] flex flex-col">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-gray-900">
              Select Heroes for {player === 'player1' ? 'Player 1' : 'Player 2'}
            </h2>
            <Button variant="secondary" onClick={onClose}>
              Close
            </Button>
          </div>
          
          <div className="mt-4">
            <input
              type="text"
              placeholder="Search heroes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input max-w-sm"
            />
          </div>
          
          <div className="mt-2 text-sm text-gray-600">
            Selected: {selectedHeroes.length}/10
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredHeroes.map((hero) => (
              <div
                key={hero.id}
                className={`card p-4 cursor-pointer transition-colors ${
                  isSelected(hero.id) ? 'bg-primary-50 border-primary-200' : 'hover:bg-gray-50'
                }`}
                onClick={() => {
                  if (isSelected(hero.id)) {
                    onRemoveHero(hero.id);
                  } else if (selectedHeroes.length < 10) {
                    onSelectHero(hero);
                  }
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{hero.name}</h4>
                  {isSelected(hero.id) && (
                    <div className="w-4 h-4 bg-primary-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  )}
                </div>
                <div className="text-sm text-gray-500 capitalize mb-2">{hero.type}</div>
                <div className="text-xs text-gray-400 space-y-1">
                  <div>Damage: {hero.benchmarks.damage}</div>
                  <div>Support: {hero.benchmarks.support}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
