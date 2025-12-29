import { Point, Grid } from './types';

export function countSolutions(grid: Grid, limit: number = 2): number {
  const size = grid.length;
  let solutionsFound = 0;
  
  const placedQueens: Point[] = [];

  function solve(row: number) {
    if (solutionsFound >= limit) return;

    if (row === size) {
      solutionsFound++;
      return;
    }

    for (let col = 0; col < size; col++) {
      if (placedQueens.some(q => q.c === col)) continue;
      
      const region = grid[row][col];
      if (placedQueens.some(q => grid[q.r][q.c] === region)) continue;

      const touching = placedQueens.some(q => 
        Math.abs(q.r - row) <= 1 && Math.abs(q.c - col) <= 1
      );
      if (touching) continue;

      placedQueens.push({ r: row, c: col });
      solve(row + 1);
      placedQueens.pop();
    }
  }

  solve(0);
  return solutionsFound;
}
