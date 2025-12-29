import { generatePuzzle } from '../core/generator';

self.onmessage = (e: MessageEvent) => {
  const { size } = e.data;
  try {
    const puzzle = generatePuzzle(size);
    self.postMessage({ type: 'SUCCESS', puzzle });
  } catch (err) {
    self.postMessage({ type: 'ERROR', message: 'Failed to generate' });
  }
};
