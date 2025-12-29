import { Grid, CellStatus } from './types';

export interface ValidationResult {
  invalidRows: Set<number>;
  invalidCols: Set<number>;
  invalidRegions: Set<number>;
  invalidCells: Set<string>;
}

export function validateBoard(board: CellStatus[][], regionGrid: Grid): ValidationResult {
  const size = board.length;
  const result: ValidationResult = {
    invalidRows: new Set(),
    invalidCols: new Set(),
    invalidRegions: new Set(),
    invalidCells: new Set(),
  };

  for (let i = 0; i < size; i++) {
    let rowQueens = 0;
    let colQueens = 0;
    for (let j = 0; j < size; j++) {
      if (board[i][j] === 'QUEEN') rowQueens++;
      if (board[j][i] === 'QUEEN') colQueens++;
    }
    if (rowQueens > 1) result.invalidRows.add(i);
    if (colQueens > 1) result.invalidCols.add(i);
  }

  const regionCounts = new Map<number, number>();
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (board[r][c] === 'QUEEN') {
        const region = regionGrid[r][c];
        regionCounts.set(region, (regionCounts.get(region) || 0) + 1);
      }
    }
  }
  regionCounts.forEach((count, regionId) => {
    if (count > 1) result.invalidRegions.add(regionId);
  });

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (board[r][c] === 'QUEEN') {
        const deltas = [[-1,-1], [-1,0], [-1,1], [0,-1], [0,1], [1,-1], [1,0], [1,1]];
        for (const [dr, dc] of deltas) {
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < size && nc >= 0 && nc < size) {
            if (board[nr][nc] === 'QUEEN') {
              result.invalidCells.add(`${r},${c}`);
              result.invalidCells.add(`${nr},${nc}`);
            }
          }
        }
      }
    }
  }

  return result;
}
