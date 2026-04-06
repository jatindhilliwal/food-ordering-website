let cart = [];
const cartDrawer = document.getElementById('cart-drawer');
const cartCount = document.getElementById('cart-count');
const cartList = document.getElementById('cart-list');
const totalPrice = document.getElementById('total-price');

function toggleCart() {
    cartDrawer.classList.toggle('active');
}

function addToCart(name, price) {
    cart.push({ name, price });
    updateUI();
}

function updateUI() {
    // Update Badge
    cartCount.innerText = cart.length;

    // Update List
    cartList.innerHTML = "";
    let total = 0;
    cart.forEach((item) => {
        const li = document.createElement('li');
        li.innerHTML = `${item.name} <span>$${item.price}</span>`;
        li.style.display = "flex";
        li.style.justifyContent = "space-between";
        li.style.marginBottom = "10px";
        cartList.appendChild(li);
        total += item.price;
    });

    totalPrice.innerText = total.toFixed(2);
}