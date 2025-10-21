import { UI } from './js/ui.js';

const ui = new UI({
  boardEl: document.getElementById('board'),
  statusEl: document.getElementById('status'),
  restartBtn: document.getElementById('restart'),
  undoBtn: document.getElementById('undo'),
  scoreX: document.getElementById('score-x'),
  scoreO: document.getElementById('score-o'),
  scoreDraw: document.getElementById('score-draw'),
  modeSelect: document.getElementById('mode'),
});
export { WIN_COMBINATIONS, checkWinner };
