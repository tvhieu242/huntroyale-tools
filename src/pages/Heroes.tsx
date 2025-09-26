import React, { useState } from 'react';
import { Plus, Search, Edit2, Trash2 } from 'lucide-react';
import { useHero } from '../context/HeroContext';
import { Hero, HeroType, HeroBenchmarks } from '../types';
import { heroTypes } from '../data/heroes';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';

export default function Heroes() {
  const { state, actions } = useHero();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<HeroType | 'all'>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingHero, setEditingHero] = useState<Hero | null>(null);

  const filteredHeroes = state.heroes.filter(hero => {
    const matchesSearch = hero.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || hero.type === filterType;
    return matchesSearch && matchesType;
  });

  const typeOptions = [
    { value: 'all', label: 'All Types' },
    ...heroTypes.map(type => ({ value: type, label: type.charAt(0).toUpperCase() + type.slice(1) }))
  ];

  return (
    <div>
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-semibold text-gray-900">Hero Management</h1>
          <p className="mt-2 text-sm text-gray-700">
            Manage your collection of {state.heroes.length} heroes. Edit their attributes, benchmarks, and types.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
          <Button onClick={() => setShowAddModal(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Hero
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Input
          type="text"
          placeholder="Search heroes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
        <Select
          options={typeOptions}
          value={filterType}
          onChange={(e) => setFilterType(e.target.value as HeroType | 'all')}
          className="max-w-sm"
        />
      </div>

      {/* Heroes Grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredHeroes.map((hero) => (
          <HeroCard
            key={hero.id}
            hero={hero}
            onEdit={() => setEditingHero(hero)}
            onDelete={() => actions.deleteHero(hero.id)}
          />
        ))}
      </div>

      {filteredHeroes.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No heroes found matching your criteria.</p>
        </div>
      )}

      {/* Add/Edit Modal */}
      {(showAddModal || editingHero) && (
        <HeroModal
          hero={editingHero}
          onClose={() => {
            setShowAddModal(false);
            setEditingHero(null);
          }}
          onSave={(hero) => {
            if (editingHero) {
              actions.updateHero(hero);
            } else {
              actions.addHero({
                ...hero,
                id: Math.random().toString(36).substr(2, 9),
              });
            }
            setShowAddModal(false);
            setEditingHero(null);
          }}
        />
      )}
    </div>
  );
}

interface HeroCardProps {
  hero: Hero;
  onEdit: () => void;
  onDelete: () => void;
}

function HeroCard({ hero, onEdit, onDelete }: HeroCardProps) {
  const getBenchmarkColor = (value: number) => {
    if (value >= 8) return 'text-green-600';
    if (value >= 6) return 'text-yellow-600';
    if (value >= 4) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium text-gray-900">{hero.name}</h3>
        <div className="flex space-x-2">
          <Button variant="secondary" size="sm" onClick={onEdit}>
            <Edit2 className="h-3 w-3" />
          </Button>
          <Button variant="danger" size="sm" onClick={onDelete}>
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>
      </div>
      
      <div className="mt-2">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
          {hero.type}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        {Object.entries(hero.benchmarks).map(([key, value]) => (
          <div key={key} className="flex justify-between">
            <span className="text-gray-600 capitalize">{key}:</span>
            <span className={getBenchmarkColor(value)}>{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface HeroModalProps {
  hero: Hero | null;
  onClose: () => void;
  onSave: (hero: Hero) => void;
}

function HeroModal({ hero, onClose, onSave }: HeroModalProps) {
  const [name, setName] = useState(hero?.name || '');
  const [type, setType] = useState<HeroType>(hero?.type || 'damage');
  const [benchmarks, setBenchmarks] = useState<HeroBenchmarks>(
    hero?.benchmarks || {
      stacking: 5,
      reflection: 5,
      poison: 5,
      fire: 5,
      damage: 5,
      support: 5,
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onSave({
      id: hero?.id || '',
      name: name.trim(),
      type,
      benchmarks,
    });
  };

  const updateBenchmark = (key: keyof HeroBenchmarks, value: number) => {
    setBenchmarks(prev => ({
      ...prev,
      [key]: Math.max(1, Math.min(10, value))
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            {hero ? 'Edit Hero' : 'Add New Hero'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Hero Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter hero name"
              required
            />

            <Select
              label="Hero Type"
              options={heroTypes.map(t => ({ value: t, label: t.charAt(0).toUpperCase() + t.slice(1) }))}
              value={type}
              onChange={(e) => setType(e.target.value as HeroType)}
            />

            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">
                Benchmarks (1-10)
              </label>
              {Object.entries(benchmarks).map(([key, value]) => (
                <div key={key} className="flex items-center space-x-3">
                  <label className="w-20 text-sm text-gray-600 capitalize">{key}:</label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={value}
                    onChange={(e) => updateBenchmark(key as keyof HeroBenchmarks, parseInt(e.target.value))}
                    className="flex-1"
                  />
                  <span className="w-6 text-sm text-gray-900">{value}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <Button type="button" variant="secondary" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit">
                {hero ? 'Update' : 'Add'} Hero
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
