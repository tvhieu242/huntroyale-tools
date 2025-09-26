# Technical Context

## Technology Stack

### Core Framework
- **React 18+**: Latest React with concurrent features
- **TypeScript**: Full type safety and better developer experience
- **Vite**: Fast build tool and development server

### State Management
- **React Context API**: Global state management
- **useReducer**: Complex state logic
- **React Query** (future): Server state management

### Styling & UI
- **Tailwind CSS**: Utility-first CSS framework
- **Headless UI**: Accessible component primitives
- **Lucide React**: Modern icon library
- **React DND**: Drag and drop functionality

### Development Tools
- **ESLint**: Code linting and consistency
- **Prettier**: Code formatting
- **Husky**: Git hooks for quality gates

### Build & Deployment
- **Vite**: Build optimization
- **GitHub Pages** (initial): Static hosting
- **Vercel** (future): Advanced deployment features

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI primitives
│   ├── hero/           # Hero-related components
│   ├── rules/          # Rule management components
│   └── battle/         # Battle and pairing components
├── pages/              # Page components
│   ├── Heroes.tsx      # Hero management
│   ├── Rules.tsx       # Rule configuration
│   └── Battle.tsx      # Battle planning
├── hooks/              # Custom React hooks
├── context/            # Context providers
├── utils/              # Utility functions
├── types/              # TypeScript definitions
├── data/               # Static data files
└── constants/          # Application constants
```

## Data Storage Strategy

### Phase 1: Local Storage
- JSON files for hero data
- localStorage for user preferences
- sessionStorage for temporary battle state

### Phase 2: Enhanced Storage
- IndexedDB for large datasets
- File export/import capabilities
- Cloud sync preparation

### Phase 3: Backend Integration
- REST API design ready
- Database schema prepared
- Authentication framework

## Performance Requirements
- **Load Time**: < 2 seconds initial load
- **Calculation Speed**: < 100ms for pairing suggestions
- **Memory Usage**: < 50MB for full hero dataset
- **Responsiveness**: 60fps interactions

## Browser Support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (responsive design)

## Development Setup
```bash
# Prerequisites
Node.js 16+
npm/yarn/pnpm

# Installation
npm create vite@latest hunt-royale-tools -- --template react-ts
cd hunt-royale-tools
npm install tailwindcss @headlessui/react lucide-react
```

## Code Quality Standards
- TypeScript strict mode
- 80%+ test coverage (future)
- ESLint clean (zero warnings)
- Prettier formatted
- Semantic commit messages
