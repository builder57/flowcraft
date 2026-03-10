/* ===============================
FLOWCRAFT RESIN STORE CART
================================ */

/* LOAD CART FROM STORAGE */

let cart = JSON.parse(localStorage.getItem("flowcraftCart")) || [];

/* GET ELEMENTS */

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");

/* ===============================
UPDATE CART UI
================================ */

function updateCart(){

cartItems.innerHTML = "";

let total = 0;
let count = 0;

cart.forEach((item,index)=>{

total += item.price * item.qty;
count += item.qty;

const div = document.createElement("div");

div.className = "cart-item";

div.innerHTML = `

<span>${item.name}</span>

<div>
<button onclick="decrease(${index})">−</button>
<span>${item.qty}</span>
<button onclick="increase(${index})">+</button>
</div>

<span>₹${item.price * item.qty}</span>

<button onclick="removeItem(${index})">x</button>

`;

cartItems.appendChild(div);

});

cartTotal.innerText = total;
cartCount.innerText = count;

localStorage.setItem("flowcraftCart", JSON.stringify(cart));

}

/* ===============================
ADD TO CART
================================ */

document.querySelectorAll(".add-cart").forEach(button=>{

button.addEventListener("click",()=>{

const card = button.closest(".product-card");

const name = card.dataset.name;
const price = parseInt(card.dataset.price);

const existing = cart.find(item => item.name === name);

if(existing){

existing.qty++;

}else{

cart.push({
name:name,
price:price,
qty:1
});

}

updateCart();

});

});

/* ===============================
INCREASE ITEM
================================ */

function increase(index){

cart[index].qty++;

updateCart();

}

/* ===============================
DECREASE ITEM
================================ */

function decrease(index){

if(cart[index].qty > 1){

cart[index].qty--;

}else{

cart.splice(index,1);

}

updateCart();

}

/* ===============================
REMOVE ITEM
================================ */

function removeItem(index){

cart.splice(index,1);

updateCart();

}

/* ===============================
LOAD CART ON PAGE START
================================ */

updateCart();
