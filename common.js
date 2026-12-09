
// NAVBAR SCROLL EFFECT

(()=>{
const navbar=document.querySelector('.navbar');

if(navbar){
window.addEventListener('scroll',()=>{
if(window.scrollY>=180){
navbar.classList.add('bg');
}else{
navbar.classList.remove('bg');
}
});
}

// CUSTOMER STAR RATINGS

const ratingStars=document.querySelectorAll('.user-dp');

ratingStars.forEach((user)=>{
const rating=parseFloat(user.dataset.rating);
const fullStars=Math.floor(rating);
const halfStar=rating%1>=0.5;
const starContainer=document.createElement('div');

starContainer.classList.add('rating-stars');

for(let i=0;i<fullStars;i++){
const star=document.createElement('i');
star.className='fa-solid fa-star';
starContainer.appendChild(star);
}

if(halfStar){
const star=document.createElement('i');
star.className='fa-solid fa-star-half-stroke';
starContainer.appendChild(star);
}

const emptyStars=5-fullStars-(halfStar?1:0);

for(let i=0;i<emptyStars;i++){
const star=document.createElement('i');
star.className='fa-regular fa-star';
starContainer.appendChild(star);
}

user.appendChild(starContainer);
});

// USER PROFILE

function loadUser(){
const username=document.querySelector('.username');
const email=document.querySelector('.email');

let user=null;

try{
user=JSON.parse(localStorage.getItem('user'));
}catch(error){
console.log('Invalid user data');
}

if(user){
if(username){
username.textContent=user.name||'User';
}
if(email){
email.textContent=user.email||'';
}
}
}

loadUser();

// LOGOUT

const logoutBtn=document.querySelector('#logout-btn');

if(logoutBtn){
logoutBtn.addEventListener('click',()=>{
localStorage.removeItem('user');
window.location.href='login.html';
});
}

// CART COUNT

function updateCartCount(count){
const cartCount=document.querySelector('.cart-item-count');

if(cartCount){
cartCount.textContent=String(count).padStart(2,'0');
}
}

// DARK MODE

const themeToggle=document.getElementById('theme-toggle');

if(themeToggle){
if(localStorage.getItem('theme')==='dark'){
document.body.classList.add('dark-mode');
themeToggle.innerHTML='<i class="fa-solid fa-sun"></i>';
}

themeToggle.addEventListener('click',()=>{
document.body.classList.toggle('dark-mode');

const dark=document.body.classList.contains('dark-mode');

localStorage.setItem('theme',dark?'dark':'light');

themeToggle.innerHTML=dark
?'<i class="fa-solid fa-sun"></i>'
:'<i class="fa-solid fa-moon"></i>';
});
}

console.log('Common.js is working');

})();
