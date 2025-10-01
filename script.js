const products = [
  {id:1, title:"Red T-Shirt", category:"Clothes", price:299, img:"red.webp"},
  {id:2, title:"Blue Jeans", category:"Clothes", price:999, img:"blue jeans.jpg"},
  {id:3, title:"Running Shoes", category:"Shoes", price:1299, img:"running shoes.webp"},
  {id:4, title:"Leather Wallet", category:"Accessories", price:499, img:"leather shoes.jpg"},
  {id:5, title:"Sports Watch", category:"Accessories", price:1499, img:"sports  website.jpg"},
  {id:6, title:"Copper Necklace", category:"Jewellery", price:899, img:"necklace.jpg"},  
  {id:7, title:"Bronze Bracelet", category:"Jewellery", price:199, img:"braclet.jpg"},
  {id:8, title:"Silver Necklace", category:"Jewellery", price:699, img:"necklace2.jpg"},
  {id:9, title:"Beauty Products", category:"Beauty and health", price:1600, img:"beauty.webp"},
  {id:10, title:"Lakme Cream", category:"Beauty and health", price:149, img:"lakme.avif"},
  {id:11, title:"Saree", category:"Women Saree", price:789, img:"Saree.jpg"},
  {id:12, title:"Airbuds", category:"Rechargable Airbuds", price:399, img:"Earbuds.webp"},
];

let cart=[]; 
let selectedProduct=null;

// render products
function renderProducts(filter="all"){
  const grid=document.getElementById("productGrid");
  grid.innerHTML="";
  products.filter(p=>filter==="all"||p.category===filter).forEach(p=>{
    const card=document.createElement("div");
    card.className="card";
    card.innerHTML=`<img src="${p.img}"><div class="card-body">
      <div class="title">${p.title}</div>
      <div class="price">₹${p.price}</div>
      <div class="meta"><span class="badge">${p.category}</span></div></div>`;
    card.onclick=()=>openModal(p);
    grid.appendChild(card);
  });
}
renderProducts();

// filter
document.getElementById("categoryFilter").addEventListener("change",e=>renderProducts(e.target.value));

// modal
function openModal(p){selectedProduct=p;
  document.getElementById("modalImg").src=p.img;
  document.getElementById("modalTitle").innerText=p.title;
  document.getElementById("modalCategory").innerText=p.category;
  document.getElementById("modalPrice").innerText="₹"+p.price;
  document.getElementById("productModal").style.display="flex";
}
function closeModal(){document.getElementById("productModal").style.display="none";}

// cart
function addToCart(){
  cart.push(selectedProduct);
  document.getElementById("cartCount").innerText=cart.length;
  closeModal();
}
document.getElementById("cartBtn").onclick=()=>openCart();
function openCart(){
  const list=document.getElementById("cartItems"); list.innerHTML="";
  cart.forEach(p=>{
    const li=document.createElement("li");
    li.innerText=`${p.title} - ₹${p.price}`;
    list.appendChild(li);
  });
  document.getElementById("cartModal").style.display="flex";
}
function closeCart(){document.getElementById("cartModal").style.display="none";}
function checkout(){
  alert("Checkout successful!");
  cart=[];
  document.getElementById("cartCount").innerText=0;
  closeCart();
}

// dark mode
document.getElementById("darkToggle").onclick=()=>{
  document.body.classList.toggle("dark");
};

// profile menu
document.getElementById("profileBtn").onclick=()=>{
  const menu=document.getElementById("profileMenu");
  menu.style.display=menu.style.display==="block"?"none":"block";
};

// auth
function openAuth(type){
  document.getElementById("authTitle").innerText=type==="login"?"Login":"Signup";
  document.getElementById("authModal").style.display="flex";
}
function closeAuth(){document.getElementById("authModal").style.display="none";}
document.getElementById("authForm").onsubmit=(e)=>{
  e.preventDefault();
  alert("Auth submitted!");
  closeAuth();
};

// placeholders
function showOrders(){alert("Orders feature coming soon!");}
function showProducts(){alert("Products management coming soon!");}

// Ad Slider JS
let adIndex=0;
setInterval(()=>{
  const track=document.getElementById("adTrack");
  adIndex=(adIndex+1)%track.children.length;
  track.style.transform=`translateX(-${adIndex*100}%)`;
},3000);

// Popup Ad JS
window.onload=()=>{
  setTimeout(()=>{document.getElementById("popupAd").style.display="flex";},2000)
};
