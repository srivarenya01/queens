import { Grid } from '../core/types';

const PALETTE = [
  '#F94144', 
  '#F3722C',
  '#F8961E',
  '#F9C74F',
  '#90BE6D',
  '#43AA8B',
  '#577590',
  '#277DA1',
  '#F9844A',
  '#4D908E',
  '#AA4465', 
  '#DDA15E',
  '#6A4C93',
  '#8AC926',
  '#1982C4',
];

export function generateColorMap(grid: Grid, size: number): string[] {
  const regionCount = size;
  
  if (regionCount <= PALETTE.length) {
    const shuffled = [...PALETTE].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, regionCount);
  }

  const colorMap: string[] = new Array(regionCount).fill('');
  
  const adj = new Array(regionCount).fill(0).map(() => new Set<number>());
  for(let r=0; r<size; r++) {
    for(let c=0; c<size; c++) {
      const id = grid[r][c];
      const deltas = [[0,1], [1,0]]; 
      for(const [dr, dc] of deltas) {
        const nr = r+dr, nc = c+dc;
        if(nr<size && nc<size) {
          const nid = grid[nr][nc];
          if(id !== nid) {
            adj[id].add(nid);
            adj[nid].add(id);
          }
        }
      }
    }
  }

  for(let i=0; i<regionCount; i++) {
    const neighborColors = new Set<string>();
    for(const neighborId of adj[i]) {
      if(colorMap[neighborId]) neighborColors.add(colorMap[neighborId]);
    }
    
    const validColor = PALETTE.find(c => !neighborColors.has(c));
    colorMap[i] = validColor || PALETTE[0];
  }

  return colorMap;
}
