/* Dish categories */

function getCategoryTemplate(category, title) {
    return `
        <section id="${category.id}" class="dish-category">
            <div class="category-heading">
                <img src="${category.image}" alt="Category">
                <h2>${title}</h2>
            </div>
            <div id="${category.id}Dishes" class="category-dishes"></div>
        </section>
    `;
}


function getPizzaTitleTemplate() {
    return `Pizza&nbsp;<span>(30cm)</span>`;
}


/* Dish cards */

function getDishTemplate(dish, price, addButton) {
    return `
        <article class="dish-card">
            <img class="dish-image" src="${dish.image}" alt="${dish.name}">
            <div class="dish-info">
                <h3>${dish.name}</h3>
                <p>${dish.description}</p>
            </div>
            <div class="dish-bottom">
                <span class="dish-price">${price}</span>
                ${addButton}
            </div>
        </article>`;
}


function getAddButtonTemplate(dishId, buttonClass, buttonText) {
    return `
        <button id="addButton${dishId}"
            class="add-button ${buttonClass}"
            onclick="addToBasket(${dishId})">
            ${buttonText}
        </button>
    `;
}


/* Basket */

function getBasketTemplate(content) {
    return `
        <h2 class="basket-title">Your Basket</h2>
        ${content}
    `;
}


function getEmptyBasketTemplate() {
    return `
        <div class="basket-empty">
            <p>Nothing here yet.<br>
                Go ahead and choose something delicious!
            </p>
            <img src="./assets/icons/shopping-cart.svg" alt="Basket">
        </div>
    `;
}


function getFilledBasketTemplate(items, summary) {
    return `
        <div class="basket-items">
            ${items}
        </div>
        <div class="basket-summary">
            ${summary}
        </div>
    `;
}


function getBasketItemTemplate(heading, quantity, price) {
    return `
        <article class="basket-item">
            ${heading}
            <div class="basket-item-bottom">
                ${quantity}
                <span>${price}</span>
            </div>
        </article>
    `;
}


function getBasketItemHeadingTemplate(amount, name, deleteButton) {
    return `
        <div class="basket-item-heading">
            <h3>${amount} x ${name}</h3>
            ${deleteButton}
        </div>
    `;
}


/* Basket quantity */

function getQuantityTemplate(dishId, amount, removeButton) {
    return `
        <div class="basket-quantity">
            ${removeButton}
            <span>${amount}</span>
            <button class="quantity-button"
                onclick="addToBasket(${dishId})"
                aria-label="Increase quantity">+</button>
        </div>
    `;
}


function getRemoveButtonTemplate(dishId) {
    return `
        <button class="quantity-button"
            onclick="removeFromBasket(${dishId})"
            aria-label="Decrease quantity">-</button>
    `;
}


function getDeleteButtonTemplate(dishId, name) {
    return `
        <button class="delete-button"
            onclick="deleteFromBasket(${dishId})"
            aria-label="Remove ${name}">
            <img src="./assets/icons/delete-black.svg" alt="Delete">
            <img src="./assets/icons/delete-orange.svg"
                class="delete-hover-icon" alt="Delete">
        </button>
    `;
}


/* Basket summary */

function getBasketSummaryTemplate(subtotal, delivery, total, orderButton) {
    return `
        <div class="basket-summary-row">
            <span>Subtotal</span><span>${subtotal}</span>
        </div>
        <div class="basket-summary-row">
            <span>Delivery fee</span><span>${delivery}</span>
        </div>
        <div class="basket-total">
            <span>Total</span><span>${total}</span>
        </div>
        ${orderButton}`;
}


function getOrderButtonTemplate(total) {
    return `
        <button class="order-button" onclick="placeOrder()">
            Buy now (${total})
        </button>
    `;
}


/* Mobile basket */

function getMobileBasketTemplate(content) {
    return `
        <div class="mobile-basket-content">
            <button class="close-button" onclick="closeMobileBasket()"
                aria-label="Close basket">×</button>
            ${content}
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
                src="./assets/icons/delivery-car.svg" alt="Delivery Car">
            <h2>Order confirmed!</h2>
            <p>Your food is on the way!</p>
        </div>
    `;
}