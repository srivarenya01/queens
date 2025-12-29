import React, { useState } from 'react';
import { MIN_GRID_SIZE, MAX_GRID_SIZE, DEFAULT_GRID_SIZE } from '../../core/constants';

interface Props {
  onStart: (size: number) => void;
  isLoading: boolean;
}

export const NewGameMenu: React.FC<Props> = ({ onStart, isLoading }) => {
  const [size, setSize] = useState(DEFAULT_GRID_SIZE);

  return (
    <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' }}>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <label style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>Grid Size: {size}x{size}</label>
        <input 
          type="range" 
          min={MIN_GRID_SIZE} 
          max={MAX_GRID_SIZE} 
          value={size} 
          onChange={(e) => setSize(Number(e.target.value))}
          disabled={isLoading}
        />
      </div>
      <button 
        onClick={() => onStart(size)} 
        disabled={isLoading}
        style={{ height: '40px', padding: '0 20px', cursor: 'pointer' }}
      >
        {isLoading ? 'Generating...' : 'New Game'}
      </button>
    </div>
  );
};
