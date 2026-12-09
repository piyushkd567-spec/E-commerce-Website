const cartItems=document.getElementById("cart-items");
const subtotalElement=document.getElementById("subtotal");
const deliveryElement=document.getElementById("delivery");
const totalElement=document.getElementById("total");
const checkoutBtn=document.getElementById("checkout-btn");

let cart=JSON.parse(localStorage.getItem("cart"))||[];

function saveCart(){
    localStorage.setItem("cart",JSON.stringify(cart));
}

function updateCartCount(){
    let count=cart.reduce((total,item)=>total+item.quantity,0);
    document.querySelector(".cart-item-count").textContent=count.toString().padStart(2,"0");
}

function renderCart(){
    cartItems.innerHTML="";
    let subtotal=0;

    if(cart.length===0){
        cartItems.innerHTML='<div class="empty-cart">Your cart is empty!<br><br><a href="search.html">Explore Products</a></div>';
    }

    cart.forEach((item,index)=>{
        subtotal+=Number(item.price)*item.quantity;

        let div=document.createElement("div");
        div.className="cart-item";

        let image=document.createElement("img");
        image.src=item.image;
        image.alt=item.name;

        let details=document.createElement("div");
        details.className="cart-item-details";

        let name=document.createElement("h3");
        name.textContent=item.name;

        let price=document.createElement("p");
        price.textContent="$"+item.price;

        let controls=document.createElement("div");
        controls.className="quantity-controls";

        let decrease=document.createElement("button");
        decrease.textContent="-";
        decrease.addEventListener("click",()=>changeQuantity(index,-1));

        let quantity=document.createElement("span");
        quantity.textContent=item.quantity;

        let increase=document.createElement("button");
        increase.textContent="+";
        increase.addEventListener("click",()=>changeQuantity(index,1));

        let remove=document.createElement("button");
        remove.className="remove-btn";
        remove.textContent="Remove";
        remove.addEventListener("click",()=>removeItem(index));

        controls.append(decrease,quantity,increase);
        details.append(name,price,controls,remove);
        div.append(image,details);
        cartItems.appendChild(div);
    });

    let delivery=cart.length>0?10:0;

    subtotalElement.textContent="$"+subtotal.toFixed(2);
    deliveryElement.textContent="$"+delivery.toFixed(2);
    totalElement.textContent="$"+(subtotal+delivery).toFixed(2);

    checkoutBtn.disabled=cart.length===0;

    updateCartCount();
}

function changeQuantity(index,change){
    cart[index].quantity+=change;

    if(cart[index].quantity<=0){
        cart.splice(index,1);
    }

    saveCart();
    renderCart();
}

function removeItem(index){
    cart.splice(index,1);
    saveCart();
    renderCart();
}

checkoutBtn.addEventListener("click",()=>{
    if(cart.length===0)return;
    window.location.href="checkout.html";
});

renderCart();