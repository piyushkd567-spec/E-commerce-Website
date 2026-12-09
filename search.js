const container=document.getElementById("product-container");
const products=Array.from(document.querySelectorAll(".product-card"));
const searchInput=document.getElementById("search-input");
const minPrice=document.getElementById("min-price");
const maxPrice=document.getElementById("max-price");
const sortPrice=document.getElementById("sort-price");
const filterBtn=document.getElementById("filter-btn");
const resetBtn=document.getElementById("reset-btn");
const noProducts=document.getElementById("no-products");

function getPrice(product){
    return Number(product.querySelector(".product-price").textContent.replace(/[^0-9.]/g,""));
}

function filterProducts(){
    const searchValue=searchInput.value.toLowerCase().trim();
    const min=minPrice.value===""?0:Number(minPrice.value);
    const max=maxPrice.value===""?Infinity:Number(maxPrice.value);

    let filtered=products.filter(product=>{
        const name=product.dataset.name.toLowerCase();
        const price=getPrice(product);

        return name.includes(searchValue)&&price>=min&&price<=max;
    });

    if(sortPrice.value==="low"){
        filtered.sort((a,b)=>getPrice(a)-getPrice(b));
    }

    if(sortPrice.value==="high"){
        filtered.sort((a,b)=>getPrice(b)-getPrice(a));
    }

    container.innerHTML="";

    filtered.forEach(product=>{
        container.appendChild(product);
    });

    noProducts.hidden=filtered.length!==0;
}

searchInput.addEventListener("input",filterProducts);
filterBtn.addEventListener("click",filterProducts);
sortPrice.addEventListener("change",filterProducts);

resetBtn.addEventListener("click",()=>{
    searchInput.value="";
    minPrice.value="";
    maxPrice.value="";
    sortPrice.value="";
    products.forEach(product=>container.appendChild(product));
    noProducts.hidden=true;
});

document.querySelectorAll(".wishlist-btn").forEach(button=>{
    button.addEventListener("click",event=>{
        event.stopPropagation();

        const product=button.closest(".product-card");
        const name=product.dataset.name;
        let wishlist=JSON.parse(localStorage.getItem("wishlist"))||[];

        const index=wishlist.findIndex(item=>item.name===name);

        if(index===-1){
            wishlist.push({
                name:name,
                price:getPrice(product),
                image:product.querySelector(".sofa-img").getAttribute("src")
            });
            button.innerHTML='<i class="fa-solid fa-heart"></i>';
        }else{
            wishlist.splice(index,1);
            button.innerHTML='<i class="fa-regular fa-heart"></i>';
        }

        localStorage.setItem("wishlist",JSON.stringify(wishlist));
    });
});

document.querySelectorAll(".wishlist-btn").forEach(button=>{
    const product=button.closest(".product-card");
    const wishlist=JSON.parse(localStorage.getItem("wishlist"))||[];

    if(wishlist.some(item=>item.name===product.dataset.name)){
        button.innerHTML='<i class="fa-solid fa-heart"></i>';
    }
});

products.forEach(product=>{
    product.addEventListener("click",event=>{
        if(event.target.closest(".wishlist-btn"))return;

        const details={
            name:product.dataset.name,
            price:getPrice(product),
            image:product.querySelector(".sofa-img").getAttribute("src")
        };

        localStorage.setItem("selectedProduct",JSON.stringify(details));
        window.location.href="product.html";
    });
});
const urlParams=new URLSearchParams(window.location.search);
const searchTerm=urlParams.get("search");

if(searchTerm){
    searchInput.value=searchTerm;
    filterProducts();
}