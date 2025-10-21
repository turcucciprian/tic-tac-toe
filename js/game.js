export const WIN_COMBINATIONS = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

export function checkWinner(b){
  for(const combo of WIN_COMBINATIONS){
    const [a,b1,c] = combo;
    if(b[a] && b[a] === b[b1] && b[a] === b[c]) return b[a];
  }
  if(b.every(Boolean)) return 'draw';
  return null;
}

export class Game {
  constructor(){
    this.reset();
    this.scores = { X:0, O:0, draw:0 };
  }

  reset(){
    this.board = Array(9).fill(null);
    this.current = 'X';
    this.winner = null;
    this.history = [];
  }

  makeMove(i){
    if(this.winner) return false;
    if(this.board[i]) return false;
    this.history.push(this.board.slice());
    this.board[i] = this.current;
    this.current = this.current === 'X' ? 'O' : 'X';
    this.winner = checkWinner(this.board);
    if(this.winner){
      if(this.winner === 'draw') this.scores.draw++;
      else this.scores[this.winner]++;
    }
    return true;
  }

  undo(){
    if(this.history.length === 0) return false;
    this.board = this.history.pop();
    this.winner = null;
    this.current = this.board.filter(Boolean).length % 2 === 0 ? 'X' : 'O';
    return true;
  }

  getBoard(){ return this.board; }
  getCurrent(){ return this.current; }
  getWinner(){ return this.winner; }
  getScores(){ return this.scores; }
}
