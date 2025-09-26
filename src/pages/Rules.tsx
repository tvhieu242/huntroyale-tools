import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Save } from 'lucide-react';
import { useRules } from '../context/RuleContext';
import { PairingRule, StageEffectRule, StageLevelRule, HeroType, StageEffect } from '../types';
import { heroTypes } from '../data/heroes';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';

export default function Rules() {
  const { rules, actions } = useRules();
  const [activeTab, setActiveTab] = useState<'pairing' | 'stageEffect' | 'stageLevel'>('pairing');

  const tabs = [
    { id: 'pairing', name: 'Hero Pairing Rules', count: rules.pairingRules.length },
    { id: 'stageEffect', name: 'Stage Effect Rules', count: rules.stageEffectRules.length },
    { id: 'stageLevel', name: 'Stage Level Rules', count: rules.stageLevelRules.length },
  ];

  return (
    <div>
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-semibold text-gray-900">Rule Management</h1>
          <p className="mt-2 text-sm text-gray-700">
            Configure the rules that determine hero pairing recommendations and scoring.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6">
        <nav className="flex space-x-8" aria-label="Tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-200'
              }`}
            >
              {tab.name}
              <span className={`ml-2 py-0.5 px-2.5 rounded-full text-xs ${
                activeTab === tab.id
                  ? 'bg-primary-100 text-primary-600'
                  : 'bg-gray-100 text-gray-900'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === 'pairing' && <PairingRulesTab rules={rules.pairingRules} actions={actions} />}
        {activeTab === 'stageEffect' && <StageEffectRulesTab rules={rules.stageEffectRules} actions={actions} />}
        {activeTab === 'stageLevel' && <StageLevelRulesTab rules={rules.stageLevelRules} actions={actions} />}
      </div>
    </div>
  );
}

function PairingRulesTab({ rules, actions }: { rules: PairingRule[]; actions: any }) {
  const [editingRule, setEditingRule] = useState<PairingRule | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const heroTypeOptions = heroTypes.map(type => ({ 
    value: type, 
    label: type.charAt(0).toUpperCase() + type.slice(1) 
  }));

  return (
    <div>
      <div className="mb-4">
        <Button onClick={() => setShowAddForm(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Pairing Rule
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Hero Type 1
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Hero Type 2
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Priority Score
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {rules.map((rule) => (
              <tr key={rule.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 capitalize">
                  {rule.heroType1}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 capitalize">
                  {rule.heroType2}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {rule.priorityScore}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  <Button variant="secondary" size="sm" onClick={() => setEditingRule(rule)}>
                    <Edit2 className="h-3 w-3" />
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => actions.deletePairingRule(rule.id)}>
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {(showAddForm || editingRule) && (
        <PairingRuleModal
          rule={editingRule}
          heroTypeOptions={heroTypeOptions}
          onClose={() => {
            setShowAddForm(false);
            setEditingRule(null);
          }}
          onSave={(rule) => {
            if (editingRule) {
              actions.updatePairingRule(rule);
            } else {
              actions.addPairingRule({
                ...rule,
                id: Math.random().toString(36).substr(2, 9),
              });
            }
            setShowAddForm(false);
            setEditingRule(null);
          }}
        />
      )}
    </div>
  );
}

function StageEffectRulesTab({ rules, actions }: { rules: StageEffectRule[]; actions: any }) {
  const [editingRule, setEditingRule] = useState<StageEffectRule | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const stageEffectOptions = [
    { value: 'poison', label: 'Poison' },
    { value: 'fire', label: 'Fire' },
    { value: 'earth_damage', label: 'Earth Damage' },
    { value: 'none', label: 'None' },
  ];

  const heroTypeOptions = heroTypes.map(type => ({ 
    value: type, 
    label: type.charAt(0).toUpperCase() + type.slice(1) 
  }));

  return (
    <div>
      <div className="mb-4">
        <Button onClick={() => setShowAddForm(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Stage Effect Rule
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Stage Effect
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Hero Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Priority Score
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {rules.map((rule) => (
              <tr key={rule.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 capitalize">
                  {rule.stageEffect.replace('_', ' ')}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 capitalize">
                  {rule.heroType}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {rule.priorityScore}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  <Button variant="secondary" size="sm" onClick={() => setEditingRule(rule)}>
                    <Edit2 className="h-3 w-3" />
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => actions.deleteStageEffectRule(rule.id)}>
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {(showAddForm || editingRule) && (
        <StageEffectRuleModal
          rule={editingRule}
          stageEffectOptions={stageEffectOptions}
          heroTypeOptions={heroTypeOptions}
          onClose={() => {
            setShowAddForm(false);
            setEditingRule(null);
          }}
          onSave={(rule) => {
            if (editingRule) {
              actions.updateStageEffectRule(rule);
            } else {
              actions.addStageEffectRule({
                ...rule,
                id: Math.random().toString(36).substr(2, 9),
              });
            }
            setShowAddForm(false);
            setEditingRule(null);
          }}
        />
      )}
    </div>
  );
}

function StageLevelRulesTab({ rules, actions }: { rules: StageLevelRule[]; actions: any }) {
  const [editingRule, setEditingRule] = useState<StageLevelRule | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const stageLevelOptions = Array.from({ length: 7 }, (_, i) => ({
    value: i + 1,
    label: `Stage ${i + 1}`
  }));

  const heroTypeOptions = heroTypes.map(type => ({ 
    value: type, 
    label: type.charAt(0).toUpperCase() + type.slice(1) 
  }));

  return (
    <div>
      <div className="mb-4">
        <Button onClick={() => setShowAddForm(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Stage Level Rule
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Stage Level
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Hero Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Priority Score
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {rules.map((rule) => (
              <tr key={rule.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  Stage {rule.stageLevel}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 capitalize">
                  {rule.heroType}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {rule.priorityScore}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  <Button variant="secondary" size="sm" onClick={() => setEditingRule(rule)}>
                    <Edit2 className="h-3 w-3" />
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => actions.deleteStageLevelRule(rule.id)}>
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {(showAddForm || editingRule) && (
        <StageLevelRuleModal
          rule={editingRule}
          stageLevelOptions={stageLevelOptions}
          heroTypeOptions={heroTypeOptions}
          onClose={() => {
            setShowAddForm(false);
            setEditingRule(null);
          }}
          onSave={(rule) => {
            if (editingRule) {
              actions.updateStageLevelRule(rule);
            } else {
              actions.addStageLevelRule({
                ...rule,
                id: Math.random().toString(36).substr(2, 9),
              });
            }
            setShowAddForm(false);
            setEditingRule(null);
          }}
        />
      )}
    </div>
  );
}

// Modal components would be here - simplified for brevity
function PairingRuleModal({ rule, heroTypeOptions, onClose, onSave }: any) {
  const [heroType1, setHeroType1] = useState(rule?.heroType1 || 'damage');
  const [heroType2, setHeroType2] = useState(rule?.heroType2 || 'support');
  const [priorityScore, setPriorityScore] = useState(rule?.priorityScore || 5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ id: rule?.id || '', heroType1, heroType2, priorityScore });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full">
        <div className="p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            {rule ? 'Edit Pairing Rule' : 'Add New Pairing Rule'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Select
              label="Hero Type 1"
              options={heroTypeOptions}
              value={heroType1}
              onChange={(e) => setHeroType1(e.target.value)}
            />
            <Select
              label="Hero Type 2"
              options={heroTypeOptions}
              value={heroType2}
              onChange={(e) => setHeroType2(e.target.value)}
            />
            <Input
              label="Priority Score"
              type="number"
              min="0"
              max="10"
              value={priorityScore}
              onChange={(e) => setPriorityScore(parseInt(e.target.value))}
            />
            <div className="flex justify-end space-x-3 pt-4">
              <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
              <Button type="submit">Save</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function StageEffectRuleModal({ rule, stageEffectOptions, heroTypeOptions, onClose, onSave }: any) {
  const [stageEffect, setStageEffect] = useState(rule?.stageEffect || 'poison');
  const [heroType, setHeroType] = useState(rule?.heroType || 'damage');
  const [priorityScore, setPriorityScore] = useState(rule?.priorityScore || 5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ id: rule?.id || '', stageEffect, heroType, priorityScore });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full">
        <div className="p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            {rule ? 'Edit Stage Effect Rule' : 'Add New Stage Effect Rule'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Select
              label="Stage Effect"
              options={stageEffectOptions}
              value={stageEffect}
              onChange={(e) => setStageEffect(e.target.value)}
            />
            <Select
              label="Hero Type"
              options={heroTypeOptions}
              value={heroType}
              onChange={(e) => setHeroType(e.target.value)}
            />
            <Input
              label="Priority Score"
              type="number"
              min="0"
              max="10"
              value={priorityScore}
              onChange={(e) => setPriorityScore(parseInt(e.target.value))}
            />
            <div className="flex justify-end space-x-3 pt-4">
              <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
              <Button type="submit">Save</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function StageLevelRuleModal({ rule, stageLevelOptions, heroTypeOptions, onClose, onSave }: any) {
  const [stageLevel, setStageLevel] = useState(rule?.stageLevel || 1);
  const [heroType, setHeroType] = useState(rule?.heroType || 'damage');
  const [priorityScore, setPriorityScore] = useState(rule?.priorityScore || 5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ id: rule?.id || '', stageLevel, heroType, priorityScore });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full">
        <div className="p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            {rule ? 'Edit Stage Level Rule' : 'Add New Stage Level Rule'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Select
              label="Stage Level"
              options={stageLevelOptions}
              value={stageLevel}
              onChange={(e) => setStageLevel(parseInt(e.target.value))}
            />
            <Select
              label="Hero Type"
              options={heroTypeOptions}
              value={heroType}
              onChange={(e) => setHeroType(e.target.value)}
            />
            <Input
              label="Priority Score"
              type="number"
              min="0"
              max="10"
              value={priorityScore}
              onChange={(e) => setPriorityScore(parseInt(e.target.value))}
            />
            <div className="flex justify-end space-x-3 pt-4">
              <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
              <Button type="submit">Save</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
