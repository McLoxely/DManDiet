let foods = [];
let weeklyFoods = [];

// Fetch foods from server
async function loadFoods() {
    const res = await fetch('/api/foods');
    foods = await res.json();

    const select = document.getElementById('food-select');
    foods.forEach(food => {
        const option = document.createElement('option');
        option.value = food.id;
        option.textContent = food.name;
        select.appendChild(option);
    });
}

// Add food to table
document.getElementById('food-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const foodId = parseInt(document.getElementById('food-select').value);
    const grams = parseFloat(document.getElementById('food-grams').value);
    const food = foods.find(f => f.id === foodId);

    if (food) {
        const adjustedFood = {
            ...food,
            grams,
            protein: (food.protein / 100) * grams,
            carbs: (food.carbs / 100) * grams,
            fat: (food.fat / 100) * grams,
            calories: (food.calories / 100) * grams
        };
        weeklyFoods.push(adjustedFood);
        renderTable();
        renderTotals();
    }

    document.getElementById('food-form').reset();
});

function renderTable() {
    const tbody = document.querySelector('#food-table tbody');
    tbody.innerHTML = '';
    weeklyFoods.forEach(food => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${food.name}</td>
            <td>${food.grams}</td>
            <td>${food.protein.toFixed(1)}</td>
            <td>${food.carbs.toFixed(1)}</td>
            <td>${food.fat.toFixed(1)}</td>
            <td>${food.calories.toFixed(1)}</td>
        `;
        tbody.appendChild(row);
    });
}

function renderTotals() {
    const totals = weeklyFoods.reduce((acc, f) => {
        acc.protein += f.protein;
        acc.carbs += f.carbs;
        acc.fat += f.fat;
        acc.calories += f.calories;
        return acc;
    }, { protein: 0, carbs: 0, fat: 0, calories: 0 });

    const ul = document.getElementById('totals-list');
    ul.innerHTML = `
        <li>Protein: ${totals.protein.toFixed(1)} g</li>
        <li>Carbs: ${totals.carbs.toFixed(1)} g</li>
        <li>Fat: ${totals.fat.toFixed(1)} g</li>
        <li>Calories: ${totals.calories.toFixed(1)} kcal</li>
    `;
}

loadFoods();
