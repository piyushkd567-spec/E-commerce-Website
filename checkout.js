const checkoutForm=document.getElementById("checkout-form");
const checkoutItems=document.getElementById("checkout-items");

let cart=JSON.parse(localStorage.getItem("cart"))||[];

function updateCheckout(){
    checkoutItems.innerHTML="";
    let subtotal=0;

    cart.forEach(item=>{
        subtotal+=Number(item.price)*item.quantity;

        let div=document.createElement("div");
        div.className="checkout-product";

        let image=document.createElement("img");
        image.src=item.image;
        image.alt=item.name;

        let info=document.createElement("div");
        info.className="checkout-product-info";

        let name=document.createElement("p");
        name.textContent=item.name;

        let quantity=document.createElement("p");
        quantity.textContent="Quantity: "+item.quantity;

        let price=document.createElement("p");
        price.textContent="$"+(Number(item.price)*item.quantity).toFixed(2);

        info.append(name,quantity,price);
        div.append(image,info);
        checkoutItems.appendChild(div);
    });

    let delivery=cart.length>0?10:0;

    document.getElementById("checkout-subtotal").textContent="$"+subtotal.toFixed(2);
    document.getElementById("checkout-delivery").textContent="$"+delivery.toFixed(2);
    document.getElementById("checkout-total").textContent="$"+(subtotal+delivery).toFixed(2);

    document.querySelector(".cart-item-count").textContent=cart.reduce((total,item)=>total+item.quantity,0).toString().padStart(2,"0");

    if(cart.length===0){
        checkoutItems.textContent="Your cart is empty.";
        checkoutForm.querySelector("button").disabled=true;
    }
}

checkoutForm.addEventListener("submit",event=>{
    event.preventDefault();

    if(cart.length===0){
        alert("Your cart is empty!");
        return;
    }

    let order={
        orderId:"ORD"+Date.now(),
        customer:{
            name:document.getElementById("customer-name").value,
            email:document.getElementById("customer-email").value,
            phone:document.getElementById("customer-phone").value,
            address:document.getElementById("customer-address").value,
            city:document.getElementById("customer-city").value,
            pincode:document.getElementById("customer-pincode").value
        },
        products:cart,
        total:document.getElementById("checkout-total").textContent,
        date:new Date().toLocaleString()
    };

    let orders=JSON.parse(localStorage.getItem("orders"))||[];
    orders.push(order);

    localStorage.setItem("orders",JSON.stringify(orders));
    localStorage.setItem("lastOrder",JSON.stringify(order));
    localStorage.removeItem("cart");

    checkoutForm.innerHTML=`
    <div class="success-message">
        <i class="fa-solid fa-circle-check"></i>
        <h2>Order Placed Successfully!</h2>
        <p>Thank you for shopping with us.</p>
        <p>Your Order ID: ${order.orderId}</p>
        <a href="index.html">Continue Shopping</a>
    </div>
    `;
});

updateCheckout();