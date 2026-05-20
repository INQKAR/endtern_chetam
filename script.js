// === 1. ИНИЦИАЛИЗАЦИЯ ДАННЫХ И ЕДИНЫЙ ИСТОЧНИК КАРТИНОК ===
const defaultRecipes = [
    {
        name: "Burger",
        category: "meat",
        calories: "650 kcal",
        ingredients: "Beef, Cheese, Tomato",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop"
    },
    {
        name: "Cake",
        category: "dessert",
        calories: "420 kcal",
        ingredients: "Chocolate, Cream",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=600&auto=format&fit=crop"
    },
    {
        name: "Carbonara",
        category: "pasta",
        calories: "520 kcal",
        ingredients: "Pasta, Chicken, Cream",
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=600&auto=format&fit=crop"
    },
    {
        name: "Greek Salad",
        category: "salad",
        calories: "230 kcal",
        ingredients: "Feta, Olives, Tomato",
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=600&auto=format&fit=crop"
    },
    {
        name: "Pasta",
        category: "pasta",
        calories: "520 kcal",
        ingredients: "Pasta, Chicken, Cream",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=600&auto=format&fit=crop"
    }
];

// Загружаем данные из localStorage или используем дефолтные
let recipes = JSON.parse(localStorage.getItem('recipes')) || defaultRecipes;

function saveToLocalStorage() {
    localStorage.setItem('recipes', JSON.stringify(recipes));
}

$(document).ready(function () {
    // === 2. СТРАНИЦА INDEX.HTML (ГАЛЕРЕЯ И РЕЗОНАНСНЫЙ ФИЛЬТР) ===
    if ($('#gallery-grid').length > 0) {
        renderGallery('all');

        $('.gallery-filter').on('click', function () {
            $('.gallery-filter').removeClass('active');
            $(this).addClass('active');
            
            // Получаем категорию в нижнем регистре для точного сравнения
            const selectedCategory = $(this).attr('data-filter').toLowerCase();
            renderGallery(selectedCategory);
        });
    }

    function renderGallery(filter) {
        const $grid = $('#gallery-grid');
        $grid.empty();

        // Исправленная фильтрация «как часы»
        const filtered = recipes.filter(r => filter === 'all' || r.category.toLowerCase() === filter);

        if (filtered.length === 0) {
            $grid.html('<div class="col-12 text-center py-5"><p style="color:#aaa;">No recipes found in this category.</p></div>');
            return;
        }

        filtered.forEach(recipe => {
            const cardHtml = `
                <div class="col-md-4 mb-4">
                    <div class="recipe-card" style="background:#1a1a1a; border: 1px solid rgba(212,175,55,0.3); border-radius:12px; overflow:hidden;">
                        <img src="${recipe.image}" alt="${recipe.name}" style="width:100%; height:200px; object-fit:cover;">
                        <div class="p-3 text-center">
                            <span class="calories" style="display:inline-block; background:rgba(212,175,55,0.2); color:#d4af37; padding:4px 10px; border-radius:20px; font-size:12px; margin-bottom:8px;">
                                ${recipe.calories ? recipe.calories : 'N/A'}
                            </span>
                            <h4 style="font-family:'Playfair Display', serif; color:#d4af37;">${recipe.name}</h4>
                            <p style="color:#bbb; font-size:14px; margin-bottom:0;">${recipe.ingredients}</p>
                        </div>
                    </div>
                </div>
            `;
            $grid.append(cardHtml);
        });
    }

    // === 3. СТРАНИЦА ADD-RECIPE.HTML (UPGRADE/CRUD И ФИЛЬТРЫ ТАБЛИЦЫ) ===
    if ($('#recipe-table-body').length > 0) {
        renderTable();

        // Сабмит формы: добавление ИЛИ сохранение изменений (EDIT)
        $('#recipe-form').on('submit', function (e) {
            e.preventDefault();

            const name = $('#recipe-name').val().trim();
            const category = $('#recipe-category').val().toLowerCase(); // принудительный регистр
            const calories = $('#recipe-calories').val().trim();
            const ingredients = $('#recipe-ingredients').val().trim();
            const editIndex = $('#editIndex').val();

            // Если это новое блюдо, даем дефолтную картинку в зависимости от категории
            let image = "https://images.unsplash.com/photo-1495521821757-a1efb6729352?q=80&w=600&auto=format&fit=crop";
            if (category === 'meat') image = "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop";
            if (category === 'pasta') image = "https://images.unsplash.com/photo-1546549032-9571cd6b27df?q=80&w=600&auto=format&fit=crop";
            if (category === 'salad') image = "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=600&auto=format&fit=crop";
            if (category === 'dessert') image = "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=600&auto=format&fit=crop";

            if (editIndex !== "") {
                // ИСПРАВЛЕННАЯ ЛОГИКА EDIT: обновляем существующий элемент
                const idx = parseInt(editIndex);
                recipes[idx].name = name;
                recipes[idx].category = category;
                recipes[idx].calories = calories;
                recipes[idx].ingredients = ingredients;
                // сохраняем старую картинку, если она была из красивого набора
                if (!recipes[idx].image) recipes[idx].image = image;

                $('#editIndex').val('');
                $('#form-title').text('Add New Recipe');
                $('#cancel-edit-btn').addClass('d-none');
            } else {
                // Добавление нового рецепта
                recipes.push({ name, category, calories, ingredients, image });
            }

            saveToLocalStorage();
            renderTable();
            this.reset();
        });

        // Кнопка отмены редактирования
        $('#cancel-edit-btn').on('click', function () {
            $('#recipe-form')[0].reset();
            $('#editIndex').val('');
            $('#form-title').text('Add New Recipe');
            $(this).addClass('d-none');
        });

        // Фильтрация в панели управления (Категории + Поиск)
        $('#filter-category, #search-input').on('change keyup', function () {
            renderTable();
        });

        // Сортировка А-З
        let asc = true;
        $('#sort-btn').on('click', function () {
            recipes.sort((a, b) => {
                return asc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
            });
            asc = !asc;
            $(this).text(asc ? "Sort A-Z ▲" : "Sort Z-A ▼");
            saveToLocalStorage();
            renderTable();
        });
    }

    function renderTable() {
        const $tbody = $('#recipe-table-body');
        $tbody.empty();

        const searchVal = $('#search-input').val().toLowerCase();
        const filterCat = $('#filter-category').val().toLowerCase();

        let filtered = recipes.filter(r => {
            const matchesSearch = r.name.toLowerCase().includes(searchVal) || r.ingredients.toLowerCase().includes(searchVal);
            const matchesCategory = filterCat === 'all' || r.category.toLowerCase() === filterCat;
            return matchesSearch && matchesCategory;
        });

        if (filtered.length === 0) {
            $('#empty-state').removeClass('d-none');
        } else {
            $('#empty-state').addClass('d-none');
        }

        filtered.forEach((recipe) => {
            // Ищем оригинальный индекс в глобальном массиве для корректного Edit/Delete
            const originalIndex = recipes.findIndex(r => r === recipe);

            const row = `
                <tr>
                    <td>#${originalIndex + 1}</td>
                    <td class="fw-bold text-warning">${recipe.name}</td>
                    <td><span class="badge bg-secondary">${recipe.category.toUpperCase()}</span></td>
                    <td>${recipe.calories || '—'}</td>
                    <td>${recipe.ingredients}</td>
                    <td>
                        <button class="btn btn-sm btn-info edit-btn" data-index="${originalIndex}">Edit</button>
                        <button class="btn btn-sm btn-danger delete-btn" data-index="${originalIndex}">Delete</button>
                    </td>
                </tr>
            `;
            $tbody.append(row);
        });
    }

    // Обработчик кнопки EDIT (Используем делегирование событий)
    $(document).on('click', '.edit-btn', function () {
        const idx = $(this).data('index');
        const recipe = recipes[idx];

        // Заполняем форму актуальными данными
        $('#editIndex').val(idx);
        $('#recipe-name').val(recipe.name);
        $('#recipe-category').val(recipe.category.toLowerCase());
        $('#recipe-calories').val(recipe.calories);
        $('#recipe-ingredients').val(recipe.ingredients);

        // Меняем интерфейс на режим редактирования
        $('#form-title').text('Edit Recipe ' + recipe.name);
        $('#cancel-edit-btn').removeClass('d-none');
        
        // Скроллим к форме для удобства
        $('html, body').animate({ scrollTop: $('#recipe-form').offset().top - 100 }, 200);
    });

    // Обработчик кнопки DELETE
    $(document).on('click', '.delete-btn', function () {
        if (confirm('Are you sure you want to delete this recipe?')) {
            const idx = $(this).data('index');
            recipes.splice(idx, 1);
            saveToLocalStorage();
            renderTable();
        }
    });

    // === 4. МОДАЛЬНОЕ ОКНО LOGIN (ОПЦИОНАЛЬНО ДЛЯ INDEX.HTML) ===
    $('#open-login-modal').on('click', function() {
        const loginModal = new bootstrap.Modal(document.getElementById('login-modal'));
        loginModal.show();
    });
});