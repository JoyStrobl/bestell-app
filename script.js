let confirmationTimeout;
let mobileBasketTimeout;
let basketOrder = [];


/* Initialization */

function init() {
    renderCategories();
    renderDishes();
    renderBasket();
    initMobileNavigation();
    initMobileBasket();
    initOrderConfirmation();
}


/* Dish categories */

function renderCategories() {
    const dishList = document.getElementById("dishList");
    dishList.innerHTML = "";

    for (let i = 0; i < categories.length; i++) {
        const category = categories[i];
        const title = getCategoryTitle(category);
        dishList.innerHTML += getCategoryTemplate(category, title);
    }
}


function getCategoryTitle(category) {
    if (category.id === "burger") {
        return "Burger & Sandwiches";
    }

    if (category.id === "pizza") {
        return getPizzaTitleTemplate();
    }

    return category.name;
}


/* Dish cards */

function renderDishes() {
    for (let i = 0; i < myDishes.length; i++) {
        const dish = myDishes[i];
        const container = document.getElementById(dish.category + "Dishes");
        container.innerHTML += createDishContent(dish);
    }
}


function createDishContent(dish) {
    const price = formatPrice(dish.price);
    const addButton = createAddButton(dish);

    return getDishTemplate(dish, price, addButton);
}


function createAddButton(dish) {
    const buttonClass = getAddButtonClass(dish);
    const buttonText = getAddButtonText(dish);

    return getAddButtonTemplate(dish.id, buttonClass, buttonText);
}


function getAddButtonClass(dish) {
    if (dish.amount > 0) {
        return "added";
    }

    return "";
}


function getAddButtonText(dish) {
    if (dish.amount > 0) {
        return "Added " + dish.amount;
    }

    return "Add to basket";
}


function updateAddButtons() {
    for (let i = 0; i < myDishes.length; i++) {
        const dish = myDishes[i];
        const button = document.getElementById("addButton" + dish.id);

        button.textContent = getAddButtonText(dish);
        button.classList.toggle("added", dish.amount > 0);
    }
}


/* Basket rendering */

function renderBasket() {
    const basket = document.getElementById("basket");
    const scrollPosition = getBasketScrollPosition(basket);

    basket.innerHTML = createBasketContent();

    restoreBasketScrollPosition(basket, scrollPosition);
    renderMobileBasket();
    updateBasketCount();
    updateAddButtons();
}


function createBasketContent() {
    if (getBasketAmount() === 0) {
        return getBasketTemplate(getEmptyBasketTemplate());
    }

    return getBasketTemplate(createFilledBasket());
}


function createFilledBasket() {
    const items = getBasketItems();
    const summary = createBasketSummary();

    return getFilledBasketTemplate(items, summary);
}


function getBasketItems() {
    let content = "";

    for (let i = 0; i < basketOrder.length; i++) {
        const dish = getDishById(basketOrder[i]);

        if (dish.amount > 0) {
            content += createBasketItem(dish);
        }
    }

    return content;
}


function createBasketItem(dish) {
    const heading = createBasketItemHeading(dish);
    const quantity = createQuantityControls(dish);
    const price = formatPrice(getDishTotal(dish));

    return getBasketItemTemplate(heading, quantity, price);
}


function createBasketItemHeading(dish) {
    const deleteButton = getHeadingDeleteButton(dish);

    return getBasketItemHeadingTemplate(
        dish.amount, dish.name, deleteButton
    );
}


function getHeadingDeleteButton(dish) {
    if (dish.amount > 1) {
        return getDeleteButtonTemplate(dish.id, dish.name);
    }

    return "";
}


/* Basket scroll position */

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


/* Basket quantity controls */

function createQuantityControls(dish) {
    const removeButton = createRemoveButton(dish);

    return getQuantityTemplate(
        dish.id, dish.amount, removeButton
    );
}


function createRemoveButton(dish) {
    if (dish.amount === 1) {
        return getDeleteButtonTemplate(dish.id, dish.name);
    }

    return getRemoveButtonTemplate(dish.id);
}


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

function getDishTotal(dish) {
    const priceInCents = Math.round(dish.price * 100);

    return priceInCents * dish.amount / 100;
}


function getSubtotal() {
    let subtotalInCents = 0;

    for (let i = 0; i < myDishes.length; i++) {
        const dish = myDishes[i];
        subtotalInCents += Math.round(dish.price * 100) * dish.amount;
    }

    return subtotalInCents / 100;
}


function getDeliveryCost() {
    if (getBasketAmount() === 0) {
        return 0;
    }

    return deliveryCost;
}


function getTotal() {
    const subtotal = Math.round(getSubtotal() * 100);
    const delivery = Math.round(getDeliveryCost() * 100);

    return (subtotal + delivery) / 100;
}


function formatPrice(price) {
    return price.toFixed(2).replace(".", ",") + "€";
}


/* Basket summary */

function createBasketSummary() {
    const subtotal = formatPrice(getSubtotal());
    const delivery = formatPrice(getDeliveryCost());
    const total = formatPrice(getTotal());
    const orderButton = getOrderButtonTemplate(total);

    return getBasketSummaryTemplate(
        subtotal, delivery, total, orderButton
    );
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


/* Mobile navigation */

function initMobileNavigation() {
    const basketButton = document.getElementById("mobileBasketButton");

    basketButton.addEventListener("click", toggleMobileBasket);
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
        finishClosingMobileBasket();
    } else {
        updateMobileBasketPosition();
    }
}


/* Mobile basket */

function initMobileBasket() {
    window.addEventListener("scroll", updateMobileBasketPosition);
    document.addEventListener("keydown", handleMobileBasketKeydown);
}


function handleMobileBasketKeydown(event) {
    if (event.key === "Escape") {
        closeMobileBasket();
    }
}


function toggleMobileBasket() {
    const mobileBasket = document.getElementById("mobileBasket");

    if (mobileBasket.open) {
        closeMobileBasket();
    } else {
        openMobileBasket();
    }
}


function renderMobileBasket() {
    const mobileBasket = document.getElementById("mobileBasket");
    const scrollPosition = getBasketScrollPosition(mobileBasket);
    const content = createBasketContent();

    mobileBasket.innerHTML = getMobileBasketTemplate(content);

    restoreBasketScrollPosition(mobileBasket, scrollPosition);
}


function openMobileBasket() {
    const mobileBasket = document.getElementById("mobileBasket");

    if (mobileBasket.open) {
        return;
    }

    clearTimeout(mobileBasketTimeout);
    mobileBasket.classList.remove("closing");

    renderMobileBasket();
    updateMobileBasketPosition();
    mobileBasket.show();
}


function closeMobileBasket() {
    const mobileBasket = document.getElementById("mobileBasket");

    if (!mobileBasket.open || mobileBasket.classList.contains("closing")) {
        return;
    }

    mobileBasket.classList.add("closing");

    mobileBasketTimeout = setTimeout(finishClosingMobileBasket, 150);
}


function finishClosingMobileBasket() {
    const mobileBasket = document.getElementById("mobileBasket");

    clearTimeout(mobileBasketTimeout);

    if (mobileBasket.open) {
        mobileBasket.close();
    }

    mobileBasket.classList.remove("closing");
}


/* Mobile basket position */

function updateMobileBasketPosition() {
    const mobileBasket = document.getElementById("mobileBasket");
    const bottomOffset = getMobileBasketBottomOffset();

    mobileBasket.style.setProperty(
        "--basket-bottom-offset", bottomOffset + "px"
    );
}


function getMobileBasketBottomOffset() {
    const navigation = document.getElementById("mobileNavigation");
    const footer = document.querySelector(".footer");
    const navigationTop = navigation.getBoundingClientRect().top;
    const footerTop = footer.getBoundingClientRect().top;
    const availableBottom = Math.min(navigationTop, footerTop);

    return Math.max(0, window.innerHeight - availableBottom);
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

    const mobileBasket = document.getElementById("mobileBasket");

    if (mobileBasket.open) {
        closeMobileBasket();
        setTimeout(completeOrder, 150);
    } else {
        completeOrder();
    }
}


function completeOrder() {
    if (getBasketAmount() === 0) {
        return;
    }

    finishClosingMobileBasket();
    hideBasket();
    clearBasket();
    openOrderConfirmation();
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