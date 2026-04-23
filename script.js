// Get DOM elements
const dishForm = document.getElementById('dishForm');
const dishesList = document.getElementById('dishesList');

// Load dishes from localStorage
let dishes = JSON.parse(localStorage.getItem('dishes')) || [];

// Display dishes
function displayDishes() {
    if (dishes.length === 0) {
        dishesList.innerHTML = '<p class="empty-message">No dishes added yet. Be the first!</p>';
        return;
    }

    dishesList.innerHTML = dishes.map(dish => `
        <div class="dish-item">
            <h3>${dish.dish}</h3>
            <p><strong>By:</strong> ${dish.name}</p>
            <span class="category">${dish.category}</span>
        </div>
    `).join('');
}

// Handle form submission
dishForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const dish = document.getElementById('dish').value.trim();
    const category = document.getElementById('category').value;
    
    if (!name || !dish || !category) {
        alert('Please fill in all fields.');
        return;
    }
    
    // Create new dish object
    const newDish = {
        id: Date.now(),
        name,
        dish,
        category
    };
    
    // Add to dishes array
    dishes.push(newDish);
    
    // Save to localStorage
    localStorage.setItem('dishes', JSON.stringify(dishes));
    
    // Update display
    displayDishes();
    
    // Reset form
    dishForm.reset();
    
    // Show success message
    alert('Dish added successfully!');
});

// Initial display
displayDishes();