import { checkWinner } from './game.js';

export function cpuMoveRandom(b){
  const empties = b.map((v,i) => v ? null : i).filter(i => i !== null);
  if(empties.length === 0) return null;
  return empties[Math.floor(Math.random()*empties.length)];
}

export function cpuMoveMinimax(b, aiPlayer){
  const huPlayer = aiPlayer === 'X' ? 'O' : 'X';

  function minimax(boardState, player){
    const win = checkWinner(boardState);
    if(win === aiPlayer) return { score: 10 };
    if(win === huPlayer) return { score: -10 };
    if(win === 'draw') return { score: 0 };

    const avail = boardState.reduce((acc, cur, idx) => { if(!cur) acc.push(idx); return acc }, []);
    const moves = [];

    for(const idx of avail){
      const copy = boardState.slice();
      copy[idx] = player;
      const result = minimax(copy, player === 'X' ? 'O' : 'X');
      moves.push({ idx, score: result.score });
    }

    if(player === aiPlayer){
      let best = moves[0];
      for(const m of moves) if(m.score > best.score) best = m;
      return best;
    } else {
      let best = moves[0];
      for(const m of moves) if(m.score < best.score) best = m;
      return best;
    }
  }

  const best = minimax(b, aiPlayer);
  return best ? best.idx : null;
}
