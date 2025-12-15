let cart = [];
let cartCount = 0;

function addToCart(name, price) {
    cart.push({name, price});
    cartCount++;
    document.getElementById('cart-count').innerText = cartCount;
    alert(`${name} added to cart!`);
}
