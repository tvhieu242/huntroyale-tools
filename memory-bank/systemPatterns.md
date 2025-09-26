# System Architecture & Patterns

## High-Level Architecture

```
┌─────────────────────────────────────────┐
│              Frontend (React)            │
├─────────────────────────────────────────┤
│  Components    │  Pages     │  Utils     │
│  - HeroCard    │  - Heroes  │  - Calc    │
│  - RuleMatrix  │  - Rules   │  - Storage │
│  - Pairing     │  - Battle  │  - Export  │
└─────────────────────────────────────────┘
┌─────────────────────────────────────────┐
│           State Management              │
│  - Hero Store  - Rule Store  - UI Store │
└─────────────────────────────────────────┘
┌─────────────────────────────────────────┐
│            Data Layer                   │
│  - JSON Files  - Local Storage - Future │
│  - Hero Data   - User Prefs   - API     │
└─────────────────────────────────────────┘
```

## Key Design Patterns

### 1. Component Architecture
- **Container/Presenter Pattern**: Smart containers handle logic, dumb components handle display
- **Compound Components**: Complex interfaces broken into composable parts
- **Render Props**: Flexible data sharing between components

### 2. State Management Strategy
- **Context API**: Global state for heroes, rules, and application settings
- **Reducer Pattern**: Complex state updates with predictable actions
- **Local State**: Component-specific UI state

### 3. Data Flow Architecture
- **Unidirectional Flow**: Data flows down, events flow up
- **Immutable Updates**: State changes create new objects
- **Derived State**: Computed values from base state

## Core Domain Models

### Hero Model
```typescript
interface Hero {
  id: string;
  name: string;
  type: HeroType;
  benchmarks: {
    stacking: number;    // 1-10
    reflection: number;  // 1-10
    poison: number;      // 1-10
    fire: number;        // 1-10
    damage: number;      // 1-10
    support: number;     // 1-10
  };
  image?: string;
}
```

### Rule System Model
```typescript
interface PairingRule {
  heroType1: HeroType;
  heroType2: HeroType;
  priorityScore: number;
}

interface StageEffectRule {
  stageEffect: StageEffect;
  heroType: HeroType;
  priorityScore: number;
}

interface StageLevelRule {
  stageLevel: number;
  heroType: HeroType;
  priorityScore: number;
}
```

## Scalability Patterns

### 1. Module Federation
- Feature-based modules
- Lazy loading capabilities
- Independent deployment potential

### 2. Plugin Architecture
- Extensible rule system
- Custom calculator plugins
- Third-party integrations

### 3. Data Abstraction
- Repository pattern for data access
- Adapter pattern for different data sources
- Strategy pattern for calculation engines

## Performance Considerations
- Memoized calculations for pairing suggestions
- Virtual scrolling for large hero lists
- Debounced search and filtering
- Optimistic UI updates
