function init() {
    renderCategories();
    renderDishes();
    renderBasket();
    initMobileNavigation();
}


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


function renderBasket() {
    const basket = document.getElementById("basket");
    basket.innerHTML = getBasketTemplate();

    renderMobileBasket();
    updateBasketCount();
}


function getBasketItems() {
    let content = "";

    for (let i = 0; i < myDishes.length; i++) {
        if (myDishes[i].amount > 0) {
            content += getBasketItemTemplate(myDishes[i]);
        }
    }

    return content;
}


function addToBasket(dishId) {
    const dish = getDishById(dishId);
    dish.amount++;
    renderBasket();
}


function removeFromBasket(dishId) {
    const dish = getDishById(dishId);

    if (dish.amount > 0) {
        dish.amount--;
    }

    renderBasket();
}


function deleteFromBasket(dishId) {
    const dish = getDishById(dishId);
    dish.amount = 0;
    renderBasket();
}


function getDishById(dishId) {
    for (let i = 0; i < myDishes.length; i++) {
        if (myDishes[i].id === dishId) {
            return myDishes[i];
        }
    }
}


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

    mobileBasket.innerHTML = getMobileBasketTemplate();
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


/* Order */

function placeOrder() {
    if (getBasketAmount() === 0) {
        return;
    }

    closeMobileBasket();
    clearBasket();
    openOrderConfirmation();
}


function openOrderConfirmation() {
    const dialog = document.getElementById("orderConfirmation");

    dialog.innerHTML = getOrderConfirmationTemplate();
    dialog.showModal();
}


function closeOrderConfirmation() {
    const dialog = document.getElementById("orderConfirmation");

    dialog.close();
}


init();