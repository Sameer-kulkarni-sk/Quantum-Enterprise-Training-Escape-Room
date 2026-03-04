# Quantum Enterprise Training Escape Room

A React + TypeScript web application where enterprise employees solve business-themed escape room puzzles by building quantum circuits using an embedded IBM Composer-style editor (@qamposer/react).

## 🚀 Project Structure

```
Quantum-Enterprise-Training-Escape-Room/
├── package.json
├── tsconfig.json
├── vite.config.ts
├── index.html
├── README.md
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── pages/
    │   ├── HomeDashboard.tsx
    │   ├── LogisticsRoom.tsx
    │   └── [Other department rooms]
    ├── components/
    │   ├── Header.tsx
    │   ├── StoryPanel.tsx
    │   ├── SimulationPanel.tsx
    │   ├── HintPanel.tsx
    │   ├── ProgressPanel.tsx
    │   └── quantum/
    │       └── QamposerWrapper.tsx
    └── features/
        ├── game/
        │   ├── types.ts
        │   ├── gameState.ts
        │   ├── levelDefinitions.ts
        │   └── puzzles.ts
        └── quantum/
            ├── apiTypes.ts
            └── useSimulation.ts
```

## 📦 Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Start development server:**
```bash
npm run dev
```

3. **Build for production:**
```bash
npm run build
```

## 🎮 Features

### Implemented
- ✅ **Home Dashboard**: Department selection with colorful tiles
- ✅ **LogisticsRoom**: Full escape room with Qamposer integration
- ✅ **QamposerWrapper**: Integration point for @qamposer/react drag-and-drop composer
- ✅ **Real Simulation Logic**: Mock quantum simulation with success detection
- ✅ **Game State Management**: Score, hints, progress tracking
- ✅ **Success Detection**: Automatic puzzle completion detection
- ✅ **Hint System**: Progressive hints with score penalty

### Components

#### QamposerWrapper
- **Location**: `src/components/quantum/QamposerWrapper.tsx`
- **Purpose**: Wraps the @qamposer/react drag-and-drop circuit builder
- **Props**:
  - `onCircuitChange(circuit: any)`: Called when user modifies the circuit
- **Integration**: Ready for @qamposer/react package
- **Current State**: Shows placeholder with integration instructions

#### LogisticsRoom
- **Puzzle**: Balanced Route Selection (Superposition)
- **Goal**: Create ~50/50 probability distribution
- **Success Criteria**: Both P(0) and P(1) between 0.4-0.6, difference ≤ 0.2
- **Scoring**: +50 points on solve, -10 per hint

## 🔧 Qamposer Integration

### Current Status
The project is set up to use @qamposer/react but shows a placeholder until the package is fully integrated.

### To Enable Drag-and-Drop Composer:

1. **Ensure @qamposer/react is installed:**
```bash
npm install @qamposer/react
# or if using the GitHub repo:
npm install github:QAMP-62/qamposer-react
```

2. **Update QamposerWrapper.tsx:**
```typescript
// Uncomment the import:
import { Qamposer } from '@qamposer/react';

// Replace the placeholder with:
<Qamposer
  qubits={2}
  onChange={onCircuitChange}
  style={{ width: '100%', height: '100%' }}
/>
```

3. **The composer will:**
   - Provide drag-and-drop gate placement
   - Visual circuit editing
   - Real-time circuit updates
   - Export circuit as JSON/QASM

## 🎯 Puzzle System

### Logistics Department - Balanced Route Selection

**Quantum Concept**: Superposition

**Business Context**: Evaluate multiple delivery routes simultaneously using quantum parallelism.

**Objective**: Create a circuit with ~50/50 probability split.

**Success Condition**:
```typescript
const prob0 = result.probabilities['0'];
const prob1 = result.probabilities['1'];
const difference = Math.abs(prob0 - prob1);

const solved = 
  prob0 >= 0.4 && prob0 <= 0.6 &&
  prob1 >= 0.4 && prob1 <= 0.6 &&
  difference <= 0.2;
```

**Hints**:
1. "You need a circuit that doesn't fix a single route, but keeps options open."
2. "Think of a gate that creates a mix of |0⟩ and |1⟩ from |0⟩."
3. "The Hadamard on q0 is the classic way to get a 50/50 distribution."

## 🔬 Simulation

### Current Implementation
- **Mock Simulation**: `src/features/quantum/useSimulation.ts`
- **Input**: `SimulationRequest { preset: string, shots: number }`
- **Output**: `SimulationResult { counts: {...}, probabilities: {...} }`
- **Logic**: Based on circuit structure (checks for Hadamard gates)

### Future Backend Integration
Replace mock simulation with actual Qiskit backend:
```typescript
const simulateCircuit = async (circuit: any) => {
  const response = await fetch('/api/simulate', {
    method: 'POST',
    body: JSON.stringify({ circuit, shots: 1024 })
  });
  return await response.json();
};
```

## 📊 Game Mechanics

### Scoring
- **Puzzle Completion**: +50 points
- **Hint Usage**: -10 points per hint (max 3 hints)
- **Minimum Score**: 0 (never goes negative)

### Progress Tracking
- **Completed**: X / 5 departments
- **Progress**: Percentage based on completed puzzles
- **Persistent**: Stored in component state (can be moved to localStorage)

## 🎨 Styling

- **Design**: Clean, professional CSS (no UI library)
- **Colors**: Purple gradient theme (#667eea, #764ba2)
- **Layout**: Responsive grid system
- **Animations**: Smooth transitions and success banners

## 🚀 Next Steps

1. **Complete Qamposer Integration**:
   - Install @qamposer/react package
   - Uncomment integration code in QamposerWrapper
   - Test drag-and-drop functionality

2. **Backend Integration**:
   - Set up Python + Qiskit backend
   - Create /api/simulate endpoint
   - Replace mock simulation with real quantum simulation

3. **Additional Departments**:
   - Warehouse (Entanglement)
   - Finance (Quantum Parallelism)
   - Security (Quantum Key Distribution)
   - Production (Quantum Interference)

4. **Enhanced Features**:
   - Save/load game state
   - Leaderboard
   - Multiple puzzles per department
   - Tutorial mode

## 📝 Type Definitions

### Circuit Data
```typescript
interface SimulationRequest {
  preset: string;
  shots: number;
}

interface SimulationResult {
  counts: { [bitstring: string]: number };
  probabilities: { [bitstring: string]: number };
}
```

### Game State
```typescript
interface GameState {
  circuitData: any;
  simulationResult: SimulationResult | null;
  isSolved: boolean;
  hintsUsed: number;
  score: number;
  completedCount: number;
}
```

## 🤝 Contributing

This is a training application for enterprise quantum education.

## 📄 License

Internal training application for enterprise use.

---

**Note**: The @qamposer/react integration is ready but shows a placeholder until the package is fully installed and configured. Follow the integration steps above to enable the drag-and-drop circuit builder.