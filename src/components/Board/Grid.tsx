import React from 'react';
import { Cell } from './Cell';
import { CellStatus, Grid as GridType } from '../../core/types';
import { ValidationResult } from '../../core/validator';

interface Props {
  size: number;
  regionGrid: GridType;
  boardState: CellStatus[][];
  validation: ValidationResult;
  onCellClick: (r: number, c: number) => void;
  regionColors: string[];
}

export const Grid: React.FC<Props> = ({ 
  size, 
  regionGrid, 
  boardState, 
  validation, 
  onCellClick,
  regionColors 
}) => {
  return (
    <div 
      style={{ 
        display: 'grid', 
        gridTemplateColumns: `repeat(${size}, 45px)`,
        gap: '0',
        border: '4px solid #333',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
      }}
    >
      {boardState.map((row, r) => 
        row.map((status, c) => {
          const regionId = regionGrid[r][c];
          
          const isError = 
            validation.invalidRows.has(r) ||
            validation.invalidCols.has(c) ||
            validation.invalidRegions.has(regionId) ||
            validation.invalidCells.has(`${r},${c}`);

          return (
            <Cell
              key={`${r}-${c}`}
              status={status}
              color={regionColors[regionId] || '#ccc'}
              isError={isError && status === 'QUEEN'}
              onClick={() => onCellClick(r, c)}
              onRightClick={(e) => { e.preventDefault(); onCellClick(r, c); }}
            />
          );
        })
      )}
    </div>
  );
};
