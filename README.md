# 🧠 Memory Game

A React-based memory matching game built with TypeScript and Tailwind CSS.

## 🎮 How to Play

1. **Start Page**: Enter your name and choose difficulty level
2. **Game Page**: Click tiles to flip them and find matching pairs
3. **End Page**: View your results and play again

## ✨ Features

- **Multiple Difficulty Levels**: 2x2 (Easy), 4x4 (Medium), 4x5 (Hard), 6x6 (Expert)
- **Timer & Move Counter**: Track your performance
- **Sound Effects**: Audio feedback for flips, matches, and wins
- **Responsive Design**: Works on desktop and mobile
- **Smooth Animations**: 3D flip animations for tiles
- **Performance Scoring**: Get feedback based on your moves

## 🛠 Technical Implementation

### Architecture
- **React 19** with TypeScript for type safety
- **React Router** for navigation between pages
- **Tailwind CSS** for styling and responsive design
- **Custom Hooks** for timer and sound effects
- **Component-based architecture** for maintainability

### Key Components
- `StartPage`: Player name input and difficulty selection
- `GamePage`: Main game logic and board rendering
- `EndPage`: Results display with performance feedback
- `Tile`: Individual game tile with flip animation
- `Timer`: Real-time timer display

### Game Logic
1. **Board Generation**: Creates pairs of tiles and shuffles them
2. **Flip Handling**: Manages tile flipping and matching logic
3. **Win Condition**: Detects when all pairs are matched
4. **Sound System**: Web Audio API for game sounds

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
npm install
```

### Development
```bash
npm start
```
Open [http://localhost:3000](http://localhost:3000) to play the game.

### Testing
```bash
npm test
```
Runs unit tests for components.

### Build
```bash
npm run build
```
Builds the app for production.

## 🎯 Additional Features

- **Sound Effects**: Interactive audio feedback using Web Audio API
- **Performance Feedback**: Motivational messages based on move count
- **Responsive Grid**: Adapts to different screen sizes
- **Celebration Animation**: Visual feedback on game completion

## 🧪 Testing

Includes unit tests for the Timer component demonstrating:
- Correct time formatting
- Proper minute/second conversion
- Zero-padding for single digits

## 📱 Responsive Design

The game adapts to different screen sizes:
- Mobile: Smaller tiles and optimized layout
- Desktop: Larger tiles and centered design
- Tablet: Medium-sized tiles with touch-friendly spacing