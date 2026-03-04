import { GameState, Circuit } from './types';

const STORAGE_KEY = 'quantum_escape_room_state';

export const initialGameState: GameState = {
    currentLevel: 'logistics_1',
    completedLevels: [],
    currentCircuit: null,
    hintsUsed: 0,
    score: 0
};

export const loadGameState = (): GameState => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : initialGameState;
    } catch {
        return initialGameState;
    }
};

export const saveGameState = (state: GameState): void => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
        console.error('Failed to save game state:', error);
    }
};

export const completeLevel = (state: GameState, levelId: string): GameState => {
    return {
        ...state,
        completedLevels: [...new Set([...state.completedLevels, levelId])],
        score: state.score + 100
    };
};

export const updateCircuit = (state: GameState, circuit: Circuit): GameState => {
    return {
        ...state,
        currentCircuit: circuit
    };
};

export const useHint = (state: GameState): GameState => {
    return {
        ...state,
        hintsUsed: state.hintsUsed + 1,
        score: Math.max(0, state.score - 10)
    };
};