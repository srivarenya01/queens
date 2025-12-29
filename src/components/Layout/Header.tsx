import React from 'react';

export const Header: React.FC = () => {
  return (
    <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
      <h1 style={{ margin: 0, fontSize: '2.5rem' }}> Queens Game for My Queen</h1>
      <p style={{ margin: '0.5rem 0', color: '#666' }}>
        Place one Queen per Row, Column, and Color Region. No touching!
      </p>
    </header>
  );
};
