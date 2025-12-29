import { useState, useCallback, useEffect, useMemo } from 'react';
import { CellStatus, Grid } from '../core/types';
import { validateBoard, ValidationResult } from '../core/validator';

export function useGameLogic(size: number, regionGrid: Grid | null) {
  const [board, setBoard] = useState<CellStatus[][]>([]);
  const [validation, setValidation] = useState<ValidationResult>({
    invalidRows: new Set(),
    invalidCols: new Set(),
    invalidRegions: new Set(),
    invalidCells: new Set(),
  });

  useEffect(() => {
    resetBoard(size);
  }, [size]);

  useEffect(() => {
    if (regionGrid && board.length === size && regionGrid.length === size) {
      setValidation(validateBoard(board, regionGrid));
    }
  }, [board, regionGrid, size]);

  const isWon = useMemo(() => {
    if (!size || !board || board.length !== size) return false;

    let queens = 0;
    for (let r = 0; r < size; r++) {
      if (!board[r]) return false; 
      for (let c = 0; c < size; c++) {
        if (board[r][c] === 'QUEEN') queens++;
      }
    }

    const hasErrors = 
      validation.invalidRows.size > 0 || 
      validation.invalidCols.size > 0 || 
      validation.invalidRegions.size > 0 || 
      validation.invalidCells.size > 0;

    if (queens === size) {
      console.log(`Queens: ${queens}/${size}, Errors: ${hasErrors}`);
    }

    return queens === size && !hasErrors;
  }, [board, validation, size]);

  const resetBoard = useCallback((newSize: number) => {
    setBoard(Array(newSize).fill(null).map(() => Array(newSize).fill('EMPTY')));
    setValidation({
      invalidRows: new Set(),
      invalidCols: new Set(),
      invalidRegions: new Set(),
      invalidCells: new Set(),
    });
  }, []);

  const handleCellClick = useCallback((r: number, c: number) => {
    setBoard(prev => {
      if (!prev[r]) return prev;
      const newBoard = prev.map(row => [...row]);
      const current = newBoard[r][c];
      
      if (current === 'EMPTY') newBoard[r][c] = 'CROSS';
      else if (current === 'CROSS') newBoard[r][c] = 'QUEEN';
      else newBoard[r][c] = 'EMPTY';
      
      return newBoard;
    });
  }, []);

  return { board, validation, handleCellClick, resetBoard, isWon };
}
