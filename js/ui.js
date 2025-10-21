import { Game } from './game.js';
import { cpuMoveRandom, cpuMoveMinimax } from './ai.js';

export class UI {
  constructor(opts){
    this.boardEl = opts.boardEl;
    this.statusEl = opts.statusEl;
    this.restartBtn = opts.restartBtn;
    this.undoBtn = opts.undoBtn;
    this.scoreX = opts.scoreX;
    this.scoreO = opts.scoreO;
    this.scoreDraw = opts.scoreDraw;
    this.modeSelect = opts.modeSelect;

    this.game = new Game();
    this.mode = 'pvp';
    this.thinking = false;

    this.createBoard();
    this.bindButtons();
    this.render();
  }

  createBoard(){
    this.boardEl.innerHTML = '';
    for(let i=0;i<9;i++){
      const btn = document.createElement('button');
      btn.className = 'cell';
      btn.type = 'button';
      btn.setAttribute('role','gridcell');
      btn.setAttribute('aria-label',`Cell ${i+1}`);
      btn.dataset.index = i;
      btn.addEventListener('click', () => this.onCellClick(i));
      btn.addEventListener('keydown', (e) => this.onCellKeyDown(e, i));
      this.boardEl.appendChild(btn);
    }
  }

  bindButtons(){
    this.restartBtn.addEventListener('click', () => this.restart());
    this.undoBtn.addEventListener('click', () => { this.game.undo(); this.render(); });
    this.modeSelect.addEventListener('change', (e) => { this.mode = e.target.value; this.restart(); });
    window.addEventListener('keydown', (e) => {
      if(e.key.toLowerCase() === 'u') { this.game.undo(); this.render(); }
      if(e.key.toLowerCase() === 'r') this.restart();
    });
  }

  onCellClick(i){
    if(this.game.getWinner()) return;
    if(this.game.getBoard()[i]) return;
    if(this.isCpuTurn()) return;
    this.game.makeMove(i);
    this.render();
    this.scheduleCpuMoveIfNeeded();
  }

  onCellKeyDown(e,i){
    const cells = this.boardEl.querySelectorAll('.cell');
    const row = Math.floor(i/3);
    const col = i % 3;
    switch(e.key){
      case 'ArrowUp': cells[Math.max(0,row-1)*3 + col].focus(); break;
      case 'ArrowDown': cells[Math.min(2,row+1)*3 + col].focus(); break;
      case 'ArrowLeft': cells[row*3 + Math.max(0,col-1)].focus(); break;
      case 'ArrowRight': cells[row*3 + Math.min(2,col+1)].focus(); break;
      case 'Enter':
      case ' ': e.preventDefault(); this.onCellClick(i); break;
    }
  }

  isCpuTurn(){
    if(this.game.getWinner()) return false;
    if(this.mode === 'pvp') return false;
    return this.game.getCurrent() === 'O' && (this.mode === 'cpu-easy' || this.mode === 'cpu-hard');
  }

  scheduleCpuMoveIfNeeded(){
    if(!this.isCpuTurn()) return;
    if(this.thinking) return;
    this.thinking = true;
    this.statusEl.textContent = 'CPU thinking...';
    setTimeout(() => {
      const b = this.game.getBoard();
      const move = this.mode === 'cpu-easy' ? cpuMoveRandom(b) : cpuMoveMinimax(b, 'O');
      if(move != null){ this.game.makeMove(move); this.render(); }
      this.thinking = false;
    }, 350 + Math.random()*300);
  }

  restart(){ this.game.reset(); this.render(); }

  render(){
    const cells = this.boardEl.querySelectorAll('.cell');
    const board = this.game.getBoard();
    cells.forEach((el, idx) => {
      const val = board[idx];
      el.textContent = val || '';
      el.tabIndex = this.game.getWinner() ? -1 : 0;
      el.setAttribute('aria-disabled', this.game.getWinner() ? 'true' : 'false');
      el.classList.toggle('highlight', false);
      el.classList.toggle('win', false);
      el.classList.toggle('x', val === 'X');
      el.classList.toggle('o', val === 'O');
    });

    const winner = this.game.getWinner();
    if(winner && winner !== 'draw'){
      // highlight combo
      const combo = [0,1,2,3,4,5,6,7,8].find(() => false); // placeholder if needed
      // real highlight handled elsewhere if desired
    }

    this.statusEl.textContent = winner ? (winner === 'draw' ? 'Draw' : `Winner: ${winner}`) : `Turn: ${this.game.getCurrent()}`;
    this.undoBtn.disabled = this.game.history.length === 0;
    const scores = this.game.getScores();
    this.scoreX.textContent = scores.X;
    this.scoreO.textContent = scores.O;
    this.scoreDraw.textContent = scores.draw;
  }
}
