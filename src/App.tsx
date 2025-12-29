import { useEffect, useState, useMemo } from 'react';
import { usePuzzleGenerator } from './hooks/usePuzzleGenerator';
import { useGameLogic } from './hooks/useGameLogic';
import { Grid } from './components/Board/Grid';
import { NewGameMenu } from './components/Controls/NewGameMenu';
import { Header } from './components/Layout/Header';
import { generateColorMap } from './utils/colorPalette';

function App() {
  const { generate, puzzle, loading } = usePuzzleGenerator();
  
  const { board, validation, handleCellClick, resetBoard, isWon } = useGameLogic(
    puzzle?.size || 8, 
    puzzle?.grid || null
  );

  const regionColors = useMemo(() => {
    if (!puzzle) return [];
    return generateColorMap(puzzle.grid, puzzle.size);
  }, [puzzle]);

  useEffect(() => {
    if (puzzle) {
      resetBoard(puzzle.size);
    }
  }, [puzzle, resetBoard]);

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      padding: '40px',
      fontFamily: 'Segoe UI, Roboto, Helvetica, Arial, sans-serif',
      backgroundColor: '#f8f9fa'
    }}>
      <Header />
      
      <NewGameMenu onStart={generate} isLoading={loading} />

      {/* --- THE WIN BANNER --- */}
      {isWon && (
        <div style={{
          backgroundColor: '#28a745',
          color: 'white',
          padding: '20px 40px',
          borderRadius: '50px',
          marginBottom: '30px',
          fontSize: '1.5rem',
          fontWeight: 'bold',
          boxShadow: '0 10px 20px rgba(40, 167, 69, 0.3)',
          transform: 'scale(1.1)',
          transition: 'all 0.3s ease'
        }}>
          🏆 Puzzle Solved! Great Job! 🏆
        </div>
      )}
      {/* ---------------------- */}

      {puzzle && board.length > 0 ? (
        <Grid 
          size={puzzle.size}
          regionGrid={puzzle.grid}
          boardState={board}
          validation={validation}
          onCellClick={handleCellClick}
          regionColors={regionColors}
        />
      ) : (
        !loading && (
          <div style={{ marginTop: 40, color: '#666' }}>
            <p>Select a size and click New Game to start!</p>
          </div>
        )
      )}
    </div>
  );
}

export default App;
