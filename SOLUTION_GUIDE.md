# 🎯 Logistics Room - Solution Guide

## Puzzle: Balanced Route Selection

### Objective
Create a quantum circuit that produces an approximately 50/50 probability split between Route A (|0⟩) and Route B (|1⟩), demonstrating quantum superposition for simultaneous route evaluation.

---

## ✅ Correct Solution

### Circuit to Build

```
q₀ |0⟩ ──[H]──[M]──
```

**Step-by-step:**

1. **Start with one qubit in |0⟩ state**
   - The composer initializes q₀ in the ground state |0⟩ by default
   - No action needed - this is the starting point

2. **Apply Hadamard (H) gate to q₀**
   - Drag the **H gate** from the gate library
   - Drop it onto the first time slot of qubit q₀
   - This creates superposition: |0⟩ → (|0⟩ + |1⟩)/√2

3. **Add measurement to q₀**
   - Drag the **measure** operation
   - Drop it onto q₀ after the H gate
   - This collapses the superposition and records the result

4. **Run with 1024 shots**
   - Click "▶️ Run Circuit" button
   - The system runs 1024 measurements
   - Results show approximately 50% for each route

### Expected Results

```
Route Evaluation Probabilities
P(Route A) ≈ 0.500    (~512 measurements)
P(Route B) ≈ 0.500    (~512 measurements)

🚚 Route A (|0⟩)  50.0% [████████████████████]
🚛 Route B (|1⟩)  50.0% [████████████████████]
```

**Success Message:**
> ✅ Balanced superposition achieved – both routes evaluated equally! Route A and Route B each have approximately 50% probability, demonstrating quantum parallelism for simultaneous route evaluation. Logistics department unlocked!

---

## 🔬 Why This Works

### Quantum Mechanics Explanation

1. **Initial State**: |0⟩
   - Qubit starts in the ground state
   - 100% probability of measuring 0

2. **After Hadamard Gate**: (|0⟩ + |1⟩)/√2
   - Qubit is in superposition
   - Equal amplitude for both |0⟩ and |1⟩ states
   - 50% probability of measuring 0
   - 50% probability of measuring 1

3. **After Measurement**:
   - Superposition collapses to either |0⟩ or |1⟩
   - Over many shots (1024), we see ~50/50 distribution
   - This demonstrates quantum parallelism

### Business Context

In logistics, this represents:
- **Route A (|0⟩)**: First delivery route option
- **Route B (|1⟩)**: Second delivery route option
- **Superposition**: Evaluating both routes simultaneously
- **Measurement**: Making the final route decision
- **50/50 split**: Equal consideration of both options

---

## 🎮 How the Game Detects Success

### Success Criteria

The puzzle is solved when:

1. **Both probabilities in range**: 0.4 ≤ P(Route A) ≤ 0.6 AND 0.4 ≤ P(Route B) ≤ 0.6
2. **Small difference**: |P(Route A) - P(Route B)| ≤ 0.2

### Implementation

```typescript
// From src/features/game/checks.ts
export function isBalancedSuperposition(result: SimulationResult): boolean {
    const prob0 = result.probabilities['0'] ?? 0;
    const prob1 = result.probabilities['1'] ?? 0;
    
    // Check if both probabilities are in the 40-60% range
    const inRange = prob0 >= 0.4 && prob0 <= 0.6 && 
                    prob1 >= 0.4 && prob1 <= 0.6;
    
    // Check if the difference is at most 20%
    const difference = Math.abs(prob0 - prob1);
    const smallDifference = difference <= 0.2;
    
    return inRange && smallDifference;
}
```

### Why These Tolerances?

- **40-60% range**: Accounts for statistical variation in quantum measurements
- **20% max difference**: Ensures both routes are reasonably balanced
- **Hadamard gate**: Theoretically gives exactly 50/50, but measurements vary
- **1024 shots**: Provides good statistical accuracy while being fast

---

## 🚫 Common Mistakes

### ❌ No Gates
```
q₀ |0⟩ ──[M]──
```
**Result**: 100% Route A, 0% Route B  
**Why it fails**: No superposition created, stays in |0⟩

### ❌ X Gate (Bit Flip)
```
q₀ |0⟩ ──[X]──[M]──
```
**Result**: 0% Route A, 100% Route B  
**Why it fails**: Flips to |1⟩, no superposition

### ❌ No Measurement
```
q₀ |0⟩ ──[H]──
```
**Result**: May not show probabilities correctly  
**Why it fails**: Measurement needed to collapse superposition

### ❌ Wrong Qubit
```
q₀ |0⟩ ────────[M]──
q₁ |0⟩ ──[H]──[M]──
```
**Result**: Depends on which qubit is measured  
**Why it fails**: Need H on the measured qubit

---

## 💡 Hints Provided

The game provides three progressive hints:

### Hint 1 (Cost: 10 points)
> "You need a circuit that doesn't fix a single route, but keeps options open."

**What it means**: Don't use gates that deterministically choose one route (like X gate). Use a gate that creates uncertainty.

### Hint 2 (Cost: 10 points)
> "Think of a gate that creates a mix of |0⟩ and |1⟩ from |0⟩."

**What it means**: You need a gate that transforms the initial |0⟩ state into a superposition of both |0⟩ and |1⟩.

### Hint 3 (Cost: 10 points)
> "The Hadamard on q0 is the classic way to get a 50/50 distribution."

**What it means**: The answer is the Hadamard (H) gate applied to qubit 0.

---

## 🧪 Testing the Solution

### In the Application

1. Navigate to `/logistics` page
2. In the circuit composer:
   - Drag **H gate** onto q₀
   - Drag **measure** onto q₀
3. Click "▶️ Run Circuit"
4. Observe results:
   - P(Route A) ≈ 0.50
   - P(Route B) ≈ 0.50
5. Success banner appears
6. Score increases by 50 points
7. Progress shows 1/5 completed (20%)

### Expected Behavior

✅ Circuit built correctly  
✅ Simulation runs (500ms delay)  
✅ Probabilities displayed (~50/50)  
✅ Success check passes  
✅ Banner appears  
✅ Score updated: 0 → 50  
✅ Completed: 0 → 1  
✅ Progress: 0% → 20%  

---

## 🔧 Technical Implementation

### Circuit Detection

The mock simulation in `useSimulationApi.ts` detects Hadamard gates:

```typescript
function detectHadamardGate(circuit: CircuitPayload): boolean {
    // Check QASM code
    if (circuit.qasm) {
        const qasm = circuit.qasm.toLowerCase();
        return qasm.includes('h ') || qasm.includes('h;');
    }
    
    // Check raw circuit data
    if (circuit.raw) {
        const rawString = JSON.stringify(circuit.raw).toLowerCase();
        return rawString.includes('hadamard') || 
               rawString.includes('"h"') || 
               rawString.includes("'h'");
    }
    
    return false;
}
```

### Simulation Response

When Hadamard detected:
```typescript
{
    counts: {
        '0': 512,  // ~50% of 1024 shots
        '1': 512   // ~50% of 1024 shots
    },
    probabilities: {
        '0': 0.500,
        '1': 0.500
    },
    metadata: {
        executionTime: 500,
        backend: 'mock_simulator'
    }
}
```

---

## 📚 Learning Resources

### Quantum Computing Concepts

- **Superposition**: A qubit can be in multiple states simultaneously
- **Hadamard Gate**: Creates equal superposition from |0⟩ or |1⟩
- **Measurement**: Collapses superposition to a definite state
- **Quantum Parallelism**: Evaluating multiple possibilities at once

### IBM Quantum References

- [IBM Quantum Composer](https://quantum.cloud.ibm.com/composer)
- [Superposition with Qiskit](https://quantum.cloud.ibm.com/learning/modules/quantum-mechanics/superposition-with-qiskit)
- [Quantum Gates Tutorial](https://www.youtube.com/watch?v=EBUFzvBGbzQ)
- [First Quantum Circuit Guide](https://www.pluralsight.com/resources/blog/guides/programming-your-first-quantum-circuit-with-ibm-quantum-experience)

---

## ✅ Summary

**Correct Solution**: H gate on q₀, then measure q₀  
**Expected Result**: ~50% Route A, ~50% Route B  
**Success Criteria**: Both probabilities 40-60%, difference ≤ 20%  
**Reward**: +50 points, 1/5 completed, 20% progress  

The implementation correctly detects this solution and awards success!