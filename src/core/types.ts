export type Point = { r: number; c: number };
export type Grid = number[][];

export type CellStatus = 'EMPTY' | 'CROSS' | 'QUEEN';

export interface PuzzleData {
  size: number;
  grid: Grid;           
  solution: Point[];    
}
