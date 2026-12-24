"use strict";

var _TicTacToe = require("./components/TicTacToe.js");

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

function init() {
  var moveEl = document.getElementById('move-value');

  var onMove = function onMove(isXTurn) {
    var currentMove;

    if (isXTurn) {
      currentMove = 'X';
    } else {
      currentMove = 'O';
    }

    moveEl.innerText = currentMove;
  };

  var game = _TicTacToe.TicTacToe.init({
    el: document.getElementById('tic-tac-toe'),
    onMove: onMove
  });

  game.startGame();
  var restartBtn = document.getElementById('restart-btn');
  restartBtn.addEventListener('click', function () {
    game.restartGame();
  });
}