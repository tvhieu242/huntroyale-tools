# Hunt Royale Tools

A comprehensive ReactJS application for managing heroes and strategic battle planning in Hunt Royale: Action RPG Battle game.

## 🎮 Features

### Hero Management
- **Hero Pool**: Manage a collection of 50+ heroes (expandable to 93)
- **Benchmarks System**: Each hero has 6 benchmark scores (1-10): stacking, reflection, poison, fire, damage, support
- **Hero Types**: 6 different hero types - damage, support, stacking, poison, fire, reflection
- **CRUD Operations**: Add, edit, delete, and search heroes
- **Real-time Validation**: Instant feedback on team compositions

### Strategic Battle Planning
- **7-Stage Battle System**: Plan strategies for all 7 game stages
- **Stage Effects**: Configure poison, fire, earth damage, or no effects
- **Team Selection**: Build teams of exactly 10 heroes per player
- **Smart Recommendations**: AI-powered pairing suggestions based on complex rule matrix
- **Scoring Algorithm**: Multi-factor scoring system considering hero synergy, stage effects, and level progression

### Rule Management
- **Pairing Rules**: Configure hero type combinations and their priority scores
- **Stage Effect Rules**: Set bonuses for specific hero types in different stage effects
- **Stage Level Rules**: Define progression bonuses that scale with stage difficulty
- **Dynamic Rule System**: Modify rules without code changes

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd hunt-royale-tools

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
pnpm build
pnpm preview
```

## 📖 Usage Guide

### Hero Management
1. **Navigate to Heroes page** - View all available heroes
2. **Add New Hero** - Click "Add Hero" button, fill in details
3. **Edit Hero** - Click edit icon on any hero card
4. **Filter Heroes** - Use search box or type filter
5. **Benchmarks** - Adjust slider values (1-10) for each attribute

### Battle Planning
1. **Navigate to Battle page**
2. **Configure Stage** - Select stage level (1-7) and effect
3. **Select Teams** - Choose 10 heroes for each player
4. **Generate Recommendations** - Get optimized hero pairings
5. **Review Results** - Analyze scores and reasoning

### Rule Customization
1. **Navigate to Rules page**
2. **Pairing Rules** - Define hero type combination bonuses
3. **Stage Effects** - Set hero type advantages for different effects
4. **Stage Levels** - Configure level-based progression bonuses

## 🏗️ Architecture

### Technology Stack
- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS + Headless UI
- **Routing**: React Router
- **State Management**: Context API + useReducer
- **Build Tool**: Vite
- **Icons**: Lucide React

### Project Structure
```
src/
├── components/         # Reusable UI components
│   ├── ui/            # Base UI primitives
│   └── Layout.tsx     # Main layout component
├── pages/             # Page components
│   ├── Heroes.tsx     # Hero management
│   ├── Rules.tsx      # Rule configuration
│   └── Battle.tsx     # Battle planning
├── context/           # Context providers
│   ├── HeroContext.tsx
│   └── RuleContext.tsx
├── utils/             # Utility functions
│   ├── pairingCalculator.ts
│   └── storage.ts
├── types/             # TypeScript definitions
├── data/              # Static data and initial datasets
└── constants/         # Application constants
```

### Key Design Patterns
- **Feature-first organization**: Components grouped by functionality
- **Context API**: Global state management without Redux complexity
- **Compound Components**: Flexible, composable UI components
- **Type-safe development**: Full TypeScript coverage
- **Separation of concerns**: Clear boundaries between data, logic, and UI

## 🎯 Game Rules Implementation

### Pairing Priority Matrix
| Hero 1 Type | Hero 2 Type | Priority Score |
|-------------|-------------|----------------|
| damage      | support     | 10             |
| damage      | stacking    | 9              |
| reflection  | stacking    | 10             |
| reflection  | support     | 9              |

### Stage Effect Bonuses
| Stage Effect | Hero Type   | Priority Score |
|--------------|-------------|----------------|
| poison       | damage      | 10             |
| poison       | reflection  | 10             |
| fire         | damage      | 10             |
| fire         | reflection  | 10             |
| earth_damage | damage      | 10             |
| earth_damage | reflection  | 0              |

### Stage Level Progression
Heroes gain increasing bonuses based on stage level:
- **Damage heroes**: Consistent +2 bonus across all stages
- **Reflection heroes**: Scaling bonus from +2 (Stage 1) to +8 (Stage 7)

## 🔧 Customization

### Adding New Heroes
1. Navigate to Heroes page
2. Click "Add Hero" 
3. Fill in name, type, and benchmark scores
4. Heroes are automatically saved to localStorage

### Modifying Rules
1. Go to Rules page
2. Use the tabbed interface to modify different rule types
3. Add, edit, or delete rules as needed
4. Changes take effect immediately

### Expanding Hero Pool
To add more heroes programmatically:
1. Edit `src/data/expandedHeroes.ts`
2. Add new hero objects with unique IDs
3. Ensure balanced stat distributions

## 🚀 Future Enhancements

### Phase 1 Features
- [ ] Image recognition for hero detection
- [ ] Advanced filtering and sorting options
- [ ] Hero import/export functionality
- [ ] Battle history tracking

### Phase 2 Features
- [ ] Backend API integration
- [ ] User authentication and profiles
- [ ] Cloud synchronization
- [ ] Advanced analytics and statistics

### Phase 3 Features
- [ ] Real-time multiplayer features
- [ ] Tournament brackets
- [ ] Hero recommendation AI
- [ ] Mobile application

## 📝 Development

### Adding New Components
```typescript
// Follow the established patterns
import React from 'react';
import { ComponentProps } from '../types';

export default function NewComponent({ prop1, prop2 }: ComponentProps) {
  return (
    <div className="component-styles">
      {/* Component content */}
    </div>
  );
}
```

### State Management
Use the existing Context providers for global state:
```typescript
import { useHero } from '../context/HeroContext';
import { useRules } from '../context/RuleContext';

function MyComponent() {
  const { state, actions } = useHero();
  const { rules, actions: ruleActions } = useRules();
  
  // Component logic
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Hunt Royale game developers for the original game mechanics
- React community for excellent tooling and documentation
- Tailwind CSS for the utility-first CSS framework

---

**Happy Gaming! 🎮⚔️**
