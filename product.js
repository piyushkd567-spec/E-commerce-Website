const productImage=document.querySelector(".product-images");
const productTitle=document.querySelector(".product-title");
const productPrice=document.querySelector(".prices");
const cartBtn=document.querySelector(".cart-btn");
const buyBtn=document.querySelector(".buy-btn");
const cartCount=document.querySelector(".cart-item-count");
const reviewHeadline=document.querySelector(".review-headline");
const reviewField=document.querySelector(".review-field");
const reviewBtn=document.querySelector(".add-review-btn");
const reviewContainer=document.querySelector(".review-container");
const ratingStars=document.querySelectorAll(".rating-input");

let selectedRating=0;

let selectedProduct=JSON.parse(localStorage.getItem("selectedProduct"))||{
    name:"Premium Sofa",
    price:599,
    image:"img/product-image.png"
};

productImage.src=selectedProduct.image;
productTitle.textContent=selectedProduct.name;
productPrice.textContent="$"+selectedProduct.price;

function updateCartCount(){
    let cart=JSON.parse(localStorage.getItem("cart"))||[];
    let count=cart.reduce((total,item)=>total+item.quantity,0);
    cartCount.textContent=count.toString().padStart(2,"0");
}

function addToCart(){
    let cart=JSON.parse(localStorage.getItem("cart"))||[];
    let existingProduct=cart.find(item=>item.name===selectedProduct.name);

    if(existingProduct){
        existingProduct.quantity++;
    }else{
        cart.push({
            name:selectedProduct.name,
            price:Number(selectedProduct.price),
            image:selectedProduct.image,
            quantity:1
        });
    }

    localStorage.setItem("cart",JSON.stringify(cart));
    updateCartCount();
    alert("Product added to cart!");
}

cartBtn.addEventListener("click",addToCart);

buyBtn.addEventListener("click",()=>{
    addToCart();
    window.location.href="checkout.html";
});

updateCartCount();

ratingStars.forEach((star,index)=>{
    star.addEventListener("click",()=>{
        selectedRating=index+1;

        ratingStars.forEach((item,i)=>{
            item.src=i<selectedRating?"img/fill star.png":"img/no fill star.png";
        });
    });
});

function loadReviews(){
    let allReviews=JSON.parse(localStorage.getItem("productReviews"))||{};
    let reviews=allReviews[selectedProduct.name]||[];

    reviews.forEach(review=>{
        displayReview(review);
    });
}

function displayReview(review){
    let card=document.createElement("div");
    card.className="review-card";

    let title=document.createElement("h1");
    title.className="review-title";
    title.textContent=review.headline;

    let description=document.createElement("p");
    description.className="review";
    description.textContent=review.text;

    let rating=document.createElement("p");
    rating.className="review";
    rating.textContent="Rating: "+review.rating+"/5";

    card.append(title,description,rating);
    reviewContainer.appendChild(card);
}

reviewBtn.addEventListener("click",()=>{
    let headline=reviewHeadline.value.trim();
    let review=reviewField.value.trim();

    if(!headline||!review){
        alert("Please enter your review details.");
        return;
    }

    if(selectedRating===0){
        alert("Please select a star rating.");
        return;
    }

    let newReview={
        headline:headline,
        text:review,
        rating:selectedRating
    };

    let allReviews=JSON.parse(localStorage.getItem("productReviews"))||{};

    if(!allReviews[selectedProduct.name]){
        allReviews[selectedProduct.name]=[];
    }

    allReviews[selectedProduct.name].push(newReview);
    localStorage.setItem("productReviews",JSON.stringify(allReviews));

    displayReview(newReview);

    reviewHeadline.value="";
    reviewField.value="";
    selectedRating=0;

    ratingStars.forEach(star=>{
        star.src="img/no fill star.png";
    });

    alert("Review submitted successfully!");
});

loadReviews();