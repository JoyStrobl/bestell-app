/* Dish categories */

function getCategoryTemplate(category) {
    return `
        <section id="${category.id}" class="dish-category">
            <div class="category-heading">
                <img src="${category.image}" alt="">
                <h2>${category.id === "burger" ? "Burger & Sandwiches" : category.name}</h2>
            </div>
            <div id="${category.id}Dishes" class="category-dishes"></div>
        </section>
    `;
}


/* Dish cards */

function getDishTemplate(dish) {
    return `
        <article class="dish-card">
            <img class="dish-image" src="${dish.image}" alt="${dish.name}">
            <div class="dish-info">
                <h3>${dish.name}</h3>
                <p>${dish.description}</p>
            </div>
            <div class="dish-bottom">
                <span class="dish-price">${formatPrice(dish.price)}</span>
                <button class="add-button" onclick="addToBasket(${dish.id})">Add to basket</button>
            </div>
        </article>`;
}


/* Basket */

function getBasketTemplate() {
    return `
        <h2 class="basket-title">Your Basket</h2>
        ${getBasketAmount() === 0
            ? getEmptyBasketTemplate()
            : getFilledBasketTemplate()}
    `;
}


function getEmptyBasketTemplate() {
    return `
        <div class="basket-empty">
            <p>Nothing here yet.<br>
                Go ahead and choose something delicious!
            </p>
            <img src="./assets/icons/shoppingcart-white.svg" alt="">
        </div>
    `;
}


function getFilledBasketTemplate() {
    return `
        <div class="basket-items">
            ${getBasketItems()}
        </div>
        <div class="basket-summary">
            ${getBasketSummaryTemplate()}
        </div>
    `;
}


function getBasketItemTemplate(dish) {
    return `
        <article class="basket-item">
            <div class="basket-item-heading">
                <h3>${dish.amount} x ${dish.name}</h3>
                ${getDeleteButtonTemplate(dish)}
            </div>
            <div class="basket-item-bottom">
                ${getQuantityTemplate(dish)}
                <span>${formatPrice(dish.price * dish.amount)}</span>
            </div>
        </article>`;
}


function getDeleteButtonTemplate(dish) {
    return `
        <button class="delete-button" onclick="deleteFromBasket(${dish.id})"
            aria-label="Remove ${dish.name}">
            <img src="./assets/icons/delete-black.svg" alt="">
        </button>
    `;
}


function getQuantityTemplate(dish) {
    return `
        <div class="basket-quantity">
            <button onclick="removeFromBasket(${dish.id})"
                aria-label="Decrease quantity">−</button>
            <span>${dish.amount}</span>
            <button onclick="addToBasket(${dish.id})"
                aria-label="Increase quantity">+</button>
        </div>
    `;
}


function getBasketSummaryTemplate() {
    return `
        <div class="basket-summary-row">
            <span>Subtotal</span><span>${formatPrice(getSubtotal())}</span>
        </div>
        <div class="basket-summary-row">
            <span>Delivery fee</span><span>${formatPrice(getDeliveryCost())}</span>
        </div>
        <div class="basket-total">
            <span>Total</span><span>${formatPrice(getTotal())}</span>
        </div>
        ${getOrderButtonTemplate()}`;
}


function getOrderButtonTemplate() {
    return `
        <button class="order-button" onclick="placeOrder()"
            ${getBasketAmount() === 0 ? "disabled" : ""}>
            Buy now (${formatPrice(getTotal())})
        </button>
    `;
}


/* Mobile basket */

function getMobileBasketTemplate() {
    return `
        <div class="mobile-basket-content">
            <button class="close-button" onclick="closeMobileBasket()"
                aria-label="Close basket">×</button>
            ${getBasketTemplate()}
        </div>
    `;
}


/* Order confirmation */

function getOrderConfirmationTemplate() {
    return `
        <div class="confirmation-content">
            <button class="close-button" onclick="closeOrderConfirmation()"
                aria-label="Close confirmation">×</button>
            <img class="confirmation-image"
                src="./assets/icons/delivery-car.svg" alt="">
            <h2>Order confirmed!</h2>
            <p>Your food is on the way!</p>
        </div>
    `;
}