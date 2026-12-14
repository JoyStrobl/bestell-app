let confirmationTimeout;
let basketOrder = [];


/* Initialization */

function init() {
    renderCategories();
    renderDishes();
    renderBasket();
    initMobileNavigation();
    initOrderConfirmation();
}


/* Dishes */

function renderCategories() {
    const dishList = document.getElementById("dishList");
    dishList.innerHTML = "";

    for (let i = 0; i < categories.length; i++) {
        dishList.innerHTML += getCategoryTemplate(categories[i]);
    }
}


function renderDishes() {
    for (let i = 0; i < myDishes.length; i++) {
        const dish = myDishes[i];
        const categoryContainer = document.getElementById(dish.category + "Dishes");

        categoryContainer.innerHTML += getDishTemplate(dish);
    }
}


/* Basket rendering */

function renderBasket() {
    const basket = document.getElementById("basket");
    const scrollPosition = getBasketScrollPosition(basket);

    basket.innerHTML = getBasketTemplate();

    restoreBasketScrollPosition(basket, scrollPosition);
    renderMobileBasket();
    updateBasketCount();
    updateAddButtons();
}


function getBasketScrollPosition(container) {
    const basketItems = container.querySelector(".basket-items");

    if (basketItems) {
        return basketItems.scrollTop;
    }

    return 0;
}


function restoreBasketScrollPosition(container, scrollPosition) {
    const basketItems = container.querySelector(".basket-items");

    if (basketItems) {
        basketItems.scrollTop = scrollPosition;
    }
}


function updateAddButtons() {
    for (let i = 0; i < myDishes.length; i++) {
        const dish = myDishes[i];
        const button = document.getElementById("addButton" + dish.id);

        button.textContent = getAddButtonText(dish);
        button.classList.toggle("added", dish.amount > 0);
    }
}


function getBasketItems() {
    let content = "";

    for (let i = 0; i < basketOrder.length; i++) {
        const dish = getDishById(basketOrder[i]);

        if (dish.amount > 0) {
            content += getBasketItemTemplate(dish);
        }
    }

    return content;
}


/* Basket order */

function addDishToBasketOrder(dishId) {
    if (!basketOrder.includes(dishId)) {
        basketOrder.push(dishId);
    }
}


function removeDishFromBasketOrder(dishId) {
    const index = basketOrder.indexOf(dishId);

    if (index !== -1) {
        basketOrder.splice(index, 1);
    }
}


/* Basket quantity */

function addToBasket(dishId) {
    const dish = getDishById(dishId);

    addDishToBasketOrder(dishId);
    dish.amount++;

    renderBasket();
}


function removeFromBasket(dishId) {
    const dish = getDishById(dishId);

    if (dish.amount > 1) {
        dish.amount--;
    }

    renderBasket();
}


function deleteFromBasket(dishId) {
    const dish = getDishById(dishId);

    dish.amount = 0;

    removeDishFromBasketOrder(dishId);
    renderBasket();
}


function getDishById(dishId) {
    for (let i = 0; i < myDishes.length; i++) {
        if (myDishes[i].id === dishId) {
            return myDishes[i];
        }
    }
}


/* Price calculation */

function getSubtotal() {
    let subtotal = 0;

    for (let i = 0; i < myDishes.length; i++) {
        subtotal += myDishes[i].price * myDishes[i].amount;
    }

    return subtotal;
}


function getDeliveryCost() {
    if (getBasketAmount() === 0) {
        return 0;
    }

    return deliveryCost;
}


function getTotal() {
    return getSubtotal() + getDeliveryCost();
}


function getBasketAmount() {
    let amount = 0;

    for (let i = 0; i < myDishes.length; i++) {
        amount += myDishes[i].amount;
    }

    return amount;
}


function clearBasket() {
    for (let i = 0; i < myDishes.length; i++) {
        myDishes[i].amount = 0;
    }

    basketOrder = [];

    renderBasket();
}


function formatPrice(price) {
    return price.toFixed(2).replace(".", ",") + "€";
}


/* Mobile navigation */

function initMobileNavigation() {
    const basketButton = document.getElementById("mobileBasketButton");

    basketButton.addEventListener("click", openMobileBasket);

    window.addEventListener("resize", checkScreenWidth);
}


function updateBasketCount() {
    const basketCount = document.getElementById("basketCount");
    const amount = getBasketAmount();

    basketCount.textContent = amount;
    basketCount.hidden = amount === 0;
}


function checkScreenWidth() {
    if (window.innerWidth > 1100) {
        closeMobileBasket();
    }
}


/* Mobile basket */

function renderMobileBasket() {
    const mobileBasket = document.getElementById("mobileBasket");
    const scrollPosition = getBasketScrollPosition(mobileBasket);

    mobileBasket.innerHTML = getMobileBasketTemplate();

    restoreBasketScrollPosition(mobileBasket, scrollPosition);
}


function openMobileBasket() {
    const mobileBasket = document.getElementById("mobileBasket");

    renderMobileBasket();

    if (!mobileBasket.open) {
        mobileBasket.showModal();
    }
}


function closeMobileBasket() {
    const mobileBasket = document.getElementById("mobileBasket");

    if (mobileBasket.open) {
        mobileBasket.close();
    }
}


/* Basket visibility */

function hideBasket() {
    const basket = document.getElementById("basket");

    basket.classList.add("basket-hidden");
}


function showBasket() {
    const basket = document.getElementById("basket");

    basket.classList.remove("basket-hidden");
}


/* Order */

function placeOrder() {
    if (getBasketAmount() === 0) {
        return;
    }

    closeMobileBasket();
    hideBasket();
    openOrderConfirmation();

    setTimeout(clearBasket, 150);
}


/* Order confirmation */

function initOrderConfirmation() {
    const dialog = document.getElementById("orderConfirmation");

    dialog.addEventListener("cancel", handleConfirmationCancel);
}


function handleConfirmationCancel(event) {
    event.preventDefault();
    closeOrderConfirmation();
}


function openOrderConfirmation() {
    const dialog = document.getElementById("orderConfirmation");

    clearTimeout(confirmationTimeout);
    dialog.classList.remove("closing");
    dialog.innerHTML = getOrderConfirmationTemplate();
    dialog.showModal();

    confirmationTimeout = setTimeout(closeOrderConfirmation, 5000);
}


function closeOrderConfirmation() {
    const dialog = document.getElementById("orderConfirmation");

    clearTimeout(confirmationTimeout);

    if (!dialog.open || dialog.classList.contains("closing")) {
        return;
    }

    dialog.classList.add("closing");
    showBasket();
    setTimeout(finishClosingConfirmation, 150);
}


function finishClosingConfirmation() {
    const dialog = document.getElementById("orderConfirmation");

    dialog.close();
    dialog.classList.remove("closing");
}