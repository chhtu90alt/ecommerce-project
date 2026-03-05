let products = [

{name:"Laptop",price:45000,image:"https://www.techspot.com/articles-info/2336/images/corsair-xeneon-2.jpg"},
{name:"Smartphone",price:15000,image:"https://images.pexels.com/photos/163065/mobile-phone-android-apps-phone-163065.jpeg?auto=compress&cs=tinysrgb&dpr=3&h=750&w=1260"},
{name:"Headphones",price:2000,image:"https://tse2.mm.bing.net/th/id/OIP.lpPoJ-vwU8lwUSs18QzVBAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"},
{name:"Smart Watch",price:3000,image:"https://save.lk/wp-content/uploads/2020/08/s-l1600-3-5.jpg"},
{name:"Camera",price:25000,image:"https://c.pxhere.com/photos/68/ee/camera_canon_lens_photography_focus_ae1_background_dslr-104099.jpg!d"},
{name:"Laptop",price:45000,image:"https://www.techspot.com/articles-info/2336/images/corsair-xeneon-2.jpg"},
{name:"Smartphone",price:15000,image:"https://images.pexels.com/photos/163065/mobile-phone-android-apps-phone-163065.jpeg?auto=compress&cs=tinysrgb&dpr=3&h=750&w=1260"},
{name:"Headphones",price:2000,image:"https://tse2.mm.bing.net/th/id/OIP.lpPoJ-vwU8lwUSs18QzVBAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"},
{name:"Smart Watch",price:3000,image:"https://save.lk/wp-content/uploads/2020/08/s-l1600-3-5.jpg"},
{name:"Camera",price:25000,image:"https://c.pxhere.com/photos/68/ee/camera_canon_lens_photography_focus_ae1_background_dslr-104099.jpg!d"}
];



let cart = JSON.parse(localStorage.getItem("cart")) || [];

displayProducts();
displayCart();

function displayProducts(){

let list = document.getElementById("product-list");

if(!list) return;

list.innerHTML="";

products.forEach((p,i)=>{

list.innerHTML +=`

<div class="product">

<img src="${p.image}">

<h3>${p.name}</h3>

<p>₹${p.price}</p>

<button onclick="addToCart(${i})">Add to Cart</button>

</div>

`;

});

updateCounter();

}

function addToCart(i){

cart.push(products[i]);

saveCart();

updateCounter();

alert("Product added to cart");

}

function displayCart(){

let cartItems=document.getElementById("cart-items");

if(!cartItems) return;

cartItems.innerHTML="";

let total=0;

cart.forEach((item,i)=>{

total+=item.price;

cartItems.innerHTML+=`

<li>

${item.name} - ₹${item.price}

<button class="remove" onclick="removeItem(${i})">Remove</button>

</li>

`;

});

document.getElementById("total").innerText=total;

updateCounter();

}

function removeItem(i){

cart.splice(i,1);

saveCart();

displayCart();

}

function updateCounter(){

let c=document.getElementById("count");

if(c) c.innerText=cart.length;

}

function saveCart(){

localStorage.setItem("cart",JSON.stringify(cart));

}

function searchProduct(){

let input=document.getElementById("search").value.toLowerCase();

let items=document.querySelectorAll(".product");

items.forEach(item=>{

let text=item.innerText.toLowerCase();

item.style.display=text.includes(input)?"block":"none";

});

}

function toggleDark(){

document.body.classList.toggle("dark");

}