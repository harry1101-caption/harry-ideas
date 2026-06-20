# Project Process and Rules

This project is only for demonstration. Keep the structure small and focus on UI and functionality.

## Core rules

- Create a single `features/` folder for all feature code.
- Each feature should be managed independently inside `src/features/`.
- If a feature needs components, place them inside its own folder under `src/features/`.
- Do not add extra top-level folders or complicated architecture.
- Use only mock data in the app. Do not create API calls or network logic.
- Keep features self-contained and easy to isolate.
- Use Tailwind utility classes in JSX rather than custom CSS files.

## Recommended structure

- `src/features/FeatureName/`
  - `index.jsx` or `FeatureName.jsx`
  - feature-specific components
  - feature mock data
  - Tailwind utility class-based styling only

## Implementation notes

- The app should import and render feature modules from `src/features/`.
- Mock data can be stored in the feature folder or directly in the feature file.
- No shared business logic outside the feature folders unless it is truly common UI utility.
- Keep the root `src/` folder minimal and only use it for app entry files and the `features` folder.
- Use React Router for feature routes when a screen or page structure is needed.
- Use Lucide icons across feature UI for consistent visual styling.
- Use Framer Motion for simple component animations and hover states within feature folders.

## Library rules

- Add `lucide-react` for icon rendering inside features.
- Add `framer-motion` for animation and motion effects.
- Keep motion usage lightweight: entrance transitions, hover feedback, and card reveal animations.

## Example feature pattern

- `src/features/user-card/UserCard.jsx`
- `src/features/user-card/mockData.js`
- `src/features/user-card/UserCard.css`

This way, every feature is independent and easy to update or replace.
