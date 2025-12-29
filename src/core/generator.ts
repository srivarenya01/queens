import { Point, Grid } from './types';
import { countSolutions } from './solver';

export function generatePuzzle(size: number): { size:number; grid: Grid; solution: Point[] } {
  console.log(`Generating ${size}x${size} puzzle...`);
  let bestGrid: Grid | null = null;
  let bestSolution: Point[] | null = null;
  let minSolutions = Infinity;

  for (let attempt = 0; attempt < 2000; attempt++) {
    const solution = generateValidQueens(size);
    if (!solution) continue;

    const grid = growRegions(size, solution);

    const solutionsFound = countSolutions(grid, 2);
    
    if (solutionsFound === 1) {
      console.log(`Success! Unique puzzle found on attempt ${attempt}`);
      return { size, grid, solution };
    }

    if (solutionsFound > 0 && solutionsFound < minSolutions) {
      minSolutions = solutionsFound;
      bestGrid = grid;
      bestSolution = solution;
    }
  }

  if (bestGrid && bestSolution) {
    console.warn(`Could not generate unique puzzle. Returning one with ${minSolutions} solutions.`);
    return { size, grid: bestGrid, solution: bestSolution };
  }
  
  throw new Error("Failed to generate any valid board layout.");
}

function generateValidQueens(size: number): Point[] | null {
  const queens: Point[] = [];
  const cols = new Set<number>();
  
  let ops = 0;
  
  function place(r: number): boolean {
    ops++;
    if (ops > 2000) return false;
    if (r === size) return true;
    
    const possibleCols = Array.from({ length: size }, (_, i) => i)
      .filter(c => !cols.has(c))
      .sort(() => Math.random() - 0.5);

    for (const c of possibleCols) {
      const touching = queens.some(q => 
        Math.abs(q.r - r) <= 1 && Math.abs(q.c - c) <= 1
      );
      
      if (!touching) {
        queens.push({ r, c });
        cols.add(c);
        if (place(r + 1)) return true;
        cols.delete(c);
        queens.pop();
      }
    }
    return false;
  }

  return place(0) ? queens : null;
}

function growRegions(size: number, queens: Point[]): Grid {
  const grid: Grid = Array(size).fill(0).map(() => Array(size).fill(-1));
  let frontier: { r: number; c: number; id: number }[] = [];
  
  queens.forEach((q, index) => {
    grid[q.r][q.c] = index;
    getNeighbors(q.r, q.c, size).forEach(n => frontier.push({ ...n, id: index }));
  });

  while (frontier.length > 0) {
    const idx = Math.floor(Math.random() * frontier.length);
    const cell = frontier[idx];
    frontier.splice(idx, 1);

    if (grid[cell.r][cell.c] !== -1) continue;

    grid[cell.r][cell.c] = cell.id;
    getNeighbors(cell.r, cell.c, size).forEach(n => {
      if (grid[n.r][n.c] === -1) frontier.push({ ...n, id: cell.id });
    });
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === -1) {
        grid[r][c] = (r > 0) ? grid[r-1][c] : (grid[r][c-1] ?? 0);
      }
    }
  }

  return grid;
}

function getNeighbors(r: number, c: number, size: number) {
  const deltas = [[0, 1], [0, -1], [1, 0], [-1, 0]];
  const res = [];
  for (const [dr, dc] of deltas) {
    const nr = r + dr, nc = c + dc;
    if (nr >= 0 && nr < size && nc >= 0 && nc < size) res.push({ r: nr, c: nc });
  }
  return res;
}
