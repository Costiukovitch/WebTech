"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.TicTacToe = void 0;

function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _nonIterableRest(); }

function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance"); }

function _iterableToArrayLimit(arr, i) { if (!(Symbol.iterator in Object(arr) || Object.prototype.toString.call(arr) === "[object Arguments]")) { return; } var _arr = []; var _n = true; var _d = false; var _e = undefined; try { for (var _i = arr[Symbol.iterator](), _s; !(_n = (_s = _i.next()).done); _n = true) { _arr.push(_s.value); if (i && _arr.length === i) break; } } catch (err) { _d = true; _e = err; } finally { try { if (!_n && _i["return"] != null) _i["return"](); } finally { if (_d) throw _e; } } return _arr; }

function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }

var TicTacToe = {
  // Элемент с полями в дом дереве
  el: null,
  // Булевое значение закончилась ли игра
  isGameEnd: false,
  // Булевое значение
  // true если текущий ход у X
  // false если текущий ход у O
  isXTurn: true,
  // Матрица 3 на 3 с информацией о полях
  matrix: [[null, null, null], [null, null, null], [null, null, null]],
  // массив победных комбинаций
  // состоит из массивов вида [row, col]
  // если все 3 значения равны, то игра окончена
  wonCombinations: [[[1, 1], [1, 2], [1, 3]], [[2, 1], [2, 2], [2, 3]], [[3, 1], [3, 2], [3, 3]], [[1, 1], [2, 2], [3, 3]], [[1, 3], [2, 2], [3, 1]], [[1, 1], [2, 1], [3, 1]], [[1, 2], [2, 2], [3, 2]], [[1, 3], [2, 3], [3, 3]]],

  /**
   * Функция инициализации элементов и запуска игры
   * @returns {object} - текущий объект
   */
  init: function init(_ref) {
    var el = _ref.el,
        onMove = _ref.onMove;
    this.el = el;
    this.onMove = onMove;
    this.boxes = el.querySelectorAll('.tic-tac-toe__ceil');
    return this;
  },

  /**
   * Функция инициализации слушателей события клика по ячейке
   */
  initListeners: function initListeners() {
    var _this = this;

    this.boxes.forEach(function (box) {
      box.addEventListener('click', function (event) {
        // проверка не закончилась ли игра и не пустой ли блок
        if (_this.isGameEnd || !_this.isBlockEmpty(event.target)) {
          return;
        } // изменение значения элемента в матрице


        _this.setBlockValue(event.target); // изменение значения элемента в дом дереве


        _this.setBlockDom(event.target); // проверка на победу


        if (_this.checkForWin()) {
          // изменение статуса игры
          _this.setGameEndStatus();
        } // проверка на наличие пустых блоков


        if (!_this.checkHasEmptyBlocks()) {
          // изменение статуса игры
          _this.setGameEndStatus();

          if (_this.checkForWin()) {
            // изменение статуса игры, а то тут можно и вничью сыграть, хотя выиграл
            _this.setGameEndStatus();
          } else {
            setTimeout(function () {
              alert('Конец игры');
            });
            return;
          }
        } // проверка статуса игры


        if (_this.isGameEnd) {
          // вывод информации о победителе
          setTimeout(function () {
            alert('Победил ' + _this.getCurrentTurnValue());
          });
        } else {
          // изменить значение текущего хода в объекте
          _this.changeTurnValue(); // изменить значение текущего хода в дом дереве


          if (_this.onMove) {
            _this.onMove(_this.isXTurn);
          }
        }
      });
    });
  },

  /**
   * Проверка на наличие пустых блоков
   * @returns {boolean} - true если есть пустые блоки, false - если нет
   */
  checkHasEmptyBlocks: function checkHasEmptyBlocks() {
    for (var row = 0; row < this.matrix.length; row++) {
      for (var col = 0; col < this.matrix[row].length; col++) {
        if (this.matrix[row][col] === null) {
          return true;
        }
      }
    }

    return false;
  },

  /**
   * Инициализация слушателя клика и вызов колбэка текущего хода
   */
  startGame: function startGame() {
    this.initListeners();
    this.onMove(this.isXTurn);
  },

  /**
   * Сброс данных и очищение дом дерева
   */
  restartGame: function restartGame() {
    // Сбрасываем статус окончания игры
    this.isGameEnd = false; // Возвращаем ход к X

    this.isXTurn = true; // Очищаем матрицу - заполняем null

    this.matrix = [[null, null, null], [null, null, null], [null, null, null]]; // Очищаем все ячейки в DOM

    this.boxes.forEach(function (box) {
      box.textContent = '';
    });

    if (this.onMove) {
      this.onMove(this.isXTurn);
    }
  },

  /**
   * Проверка пустой ли блок
   * @param {HTMLDivElement} target - ячейка в дом дереве
   * @returns {boolean} - true если блок пустой
   */
  isBlockEmpty: function isBlockEmpty(target) {
    var _this$getBlockPositio = this.getBlockPosition(target),
        _this$getBlockPositio2 = _slicedToArray(_this$getBlockPositio, 2),
        row = _this$getBlockPositio2[0],
        col = _this$getBlockPositio2[1];

    return !this.matrix[row - 1][col - 1];
  },

  /**
   * Получение позиции блока из dataset
   * @param {HTMLDivElement} target - ячейка в дом дереве
   * @returns {array} - массив со строкой и колонкой target вида [row, col]
   */
  getBlockPosition: function getBlockPosition(target) {
    var _target$dataset = target.dataset,
        row = _target$dataset.row,
        col = _target$dataset.col;
    return [row, col];
  },

  /**
   * Изменение значения элемента в матрице
   * Определяет значение [row, col] ячейки, после чего устанавливает
   * значение в матрице для соответствующего поля
   * @param {HTMLDivElement} target - ячейка в дом дереве
   * @param {boolean?} clear - если true - отчистить ячейку в матрице
   */
  setBlockValue: function setBlockValue(target, clear) {
    // Получаем координаты ячейки
    var _this$getBlockPositio3 = this.getBlockPosition(target),
        _this$getBlockPositio4 = _slicedToArray(_this$getBlockPositio3, 2),
        row = _this$getBlockPositio4[0],
        col = _this$getBlockPositio4[1];

    if (clear) {
      this.matrix[row - 1][col - 1] = null;
      return;
    } // Иначе ставим X или O в зависимости от текущего хода


    this.matrix[row - 1][col - 1] = this.getCurrentTurnValue();
  },

  /**
   * Изменение значения элемента в дом дереве
   * Определяет текущий ход, после чего устанавливает
   * значение в дом дереве
   * @param {HTMLDivElement} target - ячейка в дом дереве
   * @param {boolean?} clear - если true - отчистить target
   */
  setBlockDom: function setBlockDom(target, clear) {
    // Если clear === true — очищаем текст ячейки
    if (clear) {
      target.textContent = '';
      return;
    }

    target.textContent = this.getCurrentTurnValue();
  },

  /**
   * Получение строки с текущем ходом
   * @returns {string} Текущий ход 'X' или 'O'
   */
  getCurrentTurnValue: function getCurrentTurnValue() {
    return this.isXTurn ? 'X' : 'O';
  },

  /**
   * Изменение текущего хода в данных
   */
  changeTurnValue: function changeTurnValue() {
    this.isXTurn = !this.isXTurn;
  },

  /**
   * Проверка победных комбинаций
   * @returns {boolean} - true если кто-то победил
   */
  checkForWin: function checkForWin() {
    for (var i = 0; i < this.wonCombinations.length; i++) {
      var _this$wonCombinations = _slicedToArray(this.wonCombinations[i], 3),
          first = _this$wonCombinations[0],
          second = _this$wonCombinations[1],
          third = _this$wonCombinations[2];

      if (this.matrix[first[0] - 1][first[1] - 1] && this.matrix[first[0] - 1][first[1] - 1] === this.matrix[second[0] - 1][second[1] - 1] && this.matrix[third[0] - 1][third[1] - 1] === this.matrix[second[0] - 1][second[1] - 1]) {
        return true;
      }
    }

    return false;
  },

  /**
   * Установить статус об окончании игры
   */
  setGameEndStatus: function setGameEndStatus() {
    this.isGameEnd = true;
  }
};
exports.TicTacToe = TicTacToe;