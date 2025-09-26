# Active Context

## Current Focus
Setting up the foundational ReactJS project structure for Hunt Royale collection tools with emphasis on scalability and maintainability.

## Immediate Objectives
1. **Project Bootstrap**: Create React + TypeScript + Vite application
2. **Core Architecture**: Establish folder structure and basic routing
3. **Hero System Foundation**: Implement hero data models and basic CRUD
4. **Pairing Engine Core**: Build rule-based calculation system

## Recent Decisions
- **React over Vue/Angular**: Better ecosystem for gaming tools
- **TypeScript**: Essential for complex rule systems and data models
- **Context API over Redux**: Simpler for initial scope, easier to migrate later
- **Tailwind CSS**: Rapid UI development with consistent design
- **Vite over Create React App**: Better performance and modern tooling

## Key Implementation Patterns
- **Feature-first organization**: Group by functionality, not technical layer
- **Separation of concerns**: Data, business logic, and UI clearly separated
- **Type-safe everything**: Comprehensive TypeScript coverage
- **Composition over inheritance**: React component patterns

## Active Considerations
- **Image recognition integration**: Prepare architecture for future CV features
- **Rule complexity scaling**: Design for more complex pairing algorithms
- **Performance optimization**: Handle 93+ heroes efficiently
- **Mobile responsiveness**: Ensure touch-friendly interfaces

## Current Challenges
1. **Complex Rule Matrix**: Multiple overlapping rule systems need clean abstraction
2. **Hero Data Management**: 93 heroes with 6 benchmarks each = substantial dataset
3. **Calculation Performance**: Real-time pairing suggestions with complex scoring
4. **Scalable Architecture**: Future-proof design without over-engineering

## Next Steps Priority
1. Create basic project structure with routing
2. Implement hero data model and storage
3. Build hero management interface
4. Create pairing calculation engine
5. Develop rule management system

## Important Notes
- Keep hero data structure flexible for future benchmark additions
- Design rule system to be configurable without code changes
- Plan for eventual backend migration from day one
- Consider accessibility from the start (keyboard navigation, screen readers)
