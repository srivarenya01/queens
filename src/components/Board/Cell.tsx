import React from 'react';
import { CellStatus } from '../../core/types';

interface Props {
  status: CellStatus;
  color: string;
  onClick: () => void;
  onRightClick: (e: React.MouseEvent) => void;
  isError?: boolean;
}

export const Cell: React.FC<Props> = ({ status, color, onClick, onRightClick, isError }) => {
  return (
    <div
      onClick={onClick}
      onContextMenu={onRightClick}
      style={{
        backgroundColor: color,
        width: '45px',
        height: '45px',
        borderRight: '1px solid rgba(0,0,0,0.1)', 
        borderBottom: '1px solid rgba(0,0,0,0.1)', 
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        fontSize: '28px',
        userSelect: 'none',
        boxSizing: 'border-box'
      }}
    >
      {status === 'QUEEN' && (
        <span style={{ 
          filter: isError ? 'grayscale(100%) brightness(50%) sepia(100%) hue-rotate(-50deg) saturate(600%) contrast(0.8)' : 'drop-shadow(0 2px 2px rgba(0,0,0,0.2))'
        }}>
          👑
        </span>
      )}
      
      {status === 'CROSS' && (
        <span style={{ 
          fontSize: '14px', 
          color: 'rgba(0,0,0,0.3)', 
          fontWeight: 'bold' 
        }}>
          ✕
        </span>
      )}
    </div>
  );
};
