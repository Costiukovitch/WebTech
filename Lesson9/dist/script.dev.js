"use strict";

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

function init() {
  var data = {
    name: 'Каталог товаров',
    hasChildren: true,
    items: [{
      name: 'Мойки',
      hasChildren: true,
      items: [{
        name: 'Ulgran',
        hasChildren: true,
        items: [{
          name: 'Smith',
          hasChildren: false,
          items: []
        }, {
          name: 'Smith',
          hasChildren: false,
          items: []
        }]
      }, {
        name: 'Vigro Mraunor',
        hasChildren: true,
        items: [{
          name: 'Smith',
          hasChildren: false,
          items: []
        }, {
          name: 'Smith',
          hasChildren: false,
          items: []
        }]
      }]
    }, {
      name: 'Фильтры',
      hasChildren: true,
      items: [{
        name: 'Ulgran',
        hasChildren: true,
        items: [{
          name: 'Smith',
          hasChildren: false,
          items: []
        }, {
          name: 'Smith',
          hasChildren: false,
          items: []
        }]
      }, {
        name: 'Vigro Mraunor',
        hasChildren: false,
        items: []
      }]
    }]
  };
  var items = new ListItems(document.getElementById('list-items'), data);
  items.render();
  items.init();

  function ListItems(el, data) {
    this.el = el;
    this.data = data; // Рендерим всё дерево из данных

    this.render = function () {
      this.el.innerHTML = this.renderParent(this.data);
    };

    this.renderParent = function (data) {
      var _this = this;

      // Если у папки нет детей, то рендерим как лист (без стрелки)
      if (!data.hasChildren || data.items.length === 0) {
        return this.renderChildren(data);
      } // Если дети есть, то рендерим родителя со стрелкой


      var childrenHtml = data.items.map(function (item) {
        return _this.renderParent(item);
      }).join('');
      return "\n            <div class=\"list-item\" data-parent>\n                <div class=\"list-item__inner\">\n                    <img class=\"list-item__arrow\" src=\"chevron-down.png\" alt=\"chevron-down\" data-open>\n                    <img class=\"list-item__folder\" src=\"folder.png\" alt=\"folder\">\n                    <span>".concat(data.name, "</span>\n                </div>\n                <div class=\"list-item__items\">\n                    ").concat(childrenHtml, "\n                </div>\n            </div>\n        ");
    }; // Рендер листа


    this.renderChildren = function (data) {
      return "\n                <div class=\"list-item\">\n                    <div class=\"list-item__inner\">\n                        <img class=\"list-item__folder\" src=\"folder.png\" alt=\"folder\">\n                        <span>".concat(data.name, "</span>\n                    </div>\n                </div>\n            ");
    }; // Делегирование через всплытие: один слушатель на контейнере


    this.init = function () {
      var _this2 = this;

      this.el.addEventListener('click', function (event) {
        // Ищем ближайший элемент с data-open
        var openBtn = event.target.closest('[data-open]');
        if (!openBtn) return; // От стрелки идём вверх до ближайшего родителя с data-parent

        var parent = openBtn.closest('[data-parent]');

        if (parent) {
          _this2.toggleItems(parent);
        }
      });
    };

    this.toggleItems = function (parent) {
      parent.classList.toggle('list-item_open');
    };
  }
}