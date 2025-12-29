import { useState, useCallback } from 'react';
import { PuzzleData } from '../core/types';
import { generatePuzzle } from '../core/generator';

export function usePuzzleGenerator() {
  const [loading, setLoading] = useState(false);
  const [puzzle, setPuzzle] = useState<PuzzleData | null>(null);

  const generate = useCallback((size: number) => {
    setLoading(true);

    setTimeout(() => {
      try {
        console.log("Starting generation for size:", size);
        const newPuzzle = generatePuzzle(size);
        console.log("Generation success:", newPuzzle);
        setPuzzle(newPuzzle);
      } catch (err) {
        console.error("Generation failed:", err);
        alert("Failed to generate a valid puzzle. Please try again.");
      } finally {
        setLoading(false);
      }
    }, 50);
  }, []);

  return { generate, puzzle, loading };
}
