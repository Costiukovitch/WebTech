if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
} else {
    init()
}

function init() {
    const data = {
        name: 'Каталог товаров',
        hasChildren: true,
        items: [
            {
                name: 'Мойки',
                hasChildren: true,
                items: [
                    {
                        name: 'Ulgran',
                        hasChildren: true,
                        items: [
                            { name: 'Smith', hasChildren: false, items: [] },
                            { name: 'Smith', hasChildren: false, items: [] }
                        ]
                    },
                    {
                        name: 'Vigro Mraunor',
                        hasChildren: true,
                        items: [
                            { name: 'Smith', hasChildren: false, items: [] },
                            { name: 'Smith', hasChildren: false, items: [] }
                        ]
                    }
                ]
            },
            {
                name: 'Фильтры',
                hasChildren: true,
                items: [
                    {
                        name: 'Ulgran',
                        hasChildren: true,
                        items: [
                            { name: 'Smith', hasChildren: false, items: [] },
                            { name: 'Smith', hasChildren: false, items: [] }
                        ]
                    },
                    {
                        name: 'Vigro Mraunor',
                        hasChildren: false,
                        items: []
                    }
                ]
            }
        ]
    }

    const items = new ListItems(document.getElementById('list-items'), data)
    items.render()
    items.init()

    function ListItems(el, data) {
        this.el = el
        this.data = data

        // Рендерим всё дерево из данных
        this.render = function () {
            this.el.innerHTML = this.renderParent(this.data)
        }

        this.renderParent = function (data) {
        // Если у папки нет детей, то рендерим как лист (без стрелки)
        if (!data.hasChildren || data.items.length === 0) {
            return this.renderChildren(data)
        }

        // Если дети есть, то рендерим родителя со стрелкой
        const childrenHtml = data.items
            .map(item => this.renderParent(item))
            .join('')

        return `
            <div class="list-item" data-parent>
                <div class="list-item__inner">
                    <img class="list-item__arrow" src="chevron-down.png" alt="chevron-down" data-open>
                    <img class="list-item__folder" src="folder.png" alt="folder">
                    <span>${data.name}</span>
                </div>
                <div class="list-item__items">
                    ${childrenHtml}
                </div>
            </div>
        `
    }

        // Рендер листа
        this.renderChildren = function (data) {
            return `
                <div class="list-item">
                    <div class="list-item__inner">
                        <img class="list-item__folder" src="folder.png" alt="folder">
                        <span>${data.name}</span>
                    </div>
                </div>
            `
        }

        // Делегирование через всплытие: один слушатель на контейнере
        this.init = function () {
            this.el.addEventListener('click', (event) => {
                // Ищем ближайший элемент с data-open
                const openBtn = event.target.closest('[data-open]')
                if (!openBtn) return

                // От стрелки идём вверх до ближайшего родителя с data-parent
                const parent = openBtn.closest('[data-parent]')
                if (parent) {
                    this.toggleItems(parent)
                }
            })
        }

        this.toggleItems = function (parent) {
            parent.classList.toggle('list-item_open')
        }
    }
}