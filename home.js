(()=>{const navbar=document.querySelector('.navbar');
window.addEventListener('scroll',()=>{
    if(scrollY>=180){
        navbar.classList.add('bg');
    }else{
        navbar.classList.remove('bg');
    }
})

const cartCount=document.querySelector(".cart-item-count");
const toast=document.getElementById("toast");

function showToast(message){
    toast.textContent=message;
    toast.classList.add("show");
    setTimeout(()=>{
        toast.classList.remove("show");
    },2500);
}

function updateCartCount(){
    const cart=JSON.parse(localStorage.getItem("cart"))||[];
    const total=cart.reduce((sum,item)=>sum+item.quantity,0);
    cartCount.textContent=String(total).padStart(2,"0");
}

function addToCart(product){
    let cart=JSON.parse(localStorage.getItem("cart"))||[];
    const existing=cart.find(item=>item.name===product.name);

    if(existing){
        existing.quantity+=1;
    }else{
        cart.push({...product,quantity:1});
    }

    localStorage.setItem("cart",JSON.stringify(cart));
    updateCartCount();
    showToast(product.name+" added to cart!");
}

document.querySelectorAll(".home-cart-btn").forEach(button=>{
    button.addEventListener("click",event=>{
        event.stopPropagation();
        const card=button.closest(".product-card");

        const product={
            name:card.dataset.name,
            price:Number(card.dataset.price),
            image:card.dataset.image
        };

        addToCart(product);
    });
});

function updateWishlistButtons(){
    const wishlist=JSON.parse(localStorage.getItem("wishlist"))||[];

    document.querySelectorAll(".home-wishlist").forEach(button=>{
        const card=button.closest(".product-card");
        const exists=wishlist.some(item=>item.name===card.dataset.name);

        button.innerHTML=exists
            ?'<i class="fa-solid fa-heart"></i>'
            :'<i class="fa-regular fa-heart"></i>';
    });
}

document.querySelectorAll(".home-wishlist").forEach(button=>{
    button.addEventListener("click",event=>{
        event.stopPropagation();

        const card=button.closest(".product-card");
        let wishlist=JSON.parse(localStorage.getItem("wishlist"))||[];

        const index=wishlist.findIndex(item=>item.name===card.dataset.name);

        if(index===-1){
            wishlist.push({
                name:card.dataset.name,
                price:Number(card.dataset.price),
                image:card.dataset.image
            });
            showToast("Added to wishlist!");
        }else{
            wishlist.splice(index,1);
            showToast("Removed from wishlist!");
        }

        localStorage.setItem("wishlist",JSON.stringify(wishlist));
        updateWishlistButtons();
    });
});

document.querySelectorAll(".product-card").forEach(card=>{
    card.addEventListener("click",event=>{
        if(event.target.closest("button"))return;

        const product={
            name:card.dataset.name,
            price:Number(card.dataset.price),
            image:card.dataset.image
        };

        let recent=JSON.parse(localStorage.getItem("recentlyViewed"))||[];
        recent=recent.filter(item=>item.name!==product.name);
        recent.unshift(product);
        localStorage.setItem("recentlyViewed",JSON.stringify(recent.slice(0,5)));

        localStorage.setItem("selectedProduct",JSON.stringify(product));
        window.location.href="product.html";
    });
});

const searchInput=document.getElementById("home-search-input");
const searchButton=document.getElementById("home-search-btn");

function searchProducts(){
    const value=searchInput.value.trim();

    if(value===""){
        showToast("Please enter a product name.");
        return;
    }

    window.location.href="search.html?search="+encodeURIComponent(value);
}

if(searchButton&&searchInput){
    searchButton.addEventListener("click",searchProducts);

    searchInput.addEventListener("keydown",event=>{
        if(event.key==="Enter"){
            searchProducts();
        }
    });
}


document.getElementById("newsletter-form").addEventListener("submit",event=>{
    event.preventDefault();

    const email=document.getElementById("newsletter-email").value.trim();

    let subscribers=JSON.parse(localStorage.getItem("subscribers"))||[];

    if(subscribers.includes(email)){
        showToast("You are already subscribed!");
        return;
    }

    subscribers.push(email);
    localStorage.setItem("subscribers",JSON.stringify(subscribers));

    showToast("Successfully subscribed!");
    event.target.reset();
});

updateCartCount();
updateWishlistButtons();
})();