class Product {
    constructor(id, name, price) {
        this.id=id;
        this.name=name;
        this.price=price;
    }
}

class CartItem {
    constructor(product, quantity){
        this.product=product;
        this.quantity=quantity;
    }
    getTotalPrice(){
        return this.product.price * this.quantity;
    }
}

class Cart {
    constructor(){
        this.items = this.LoadFromLocalStorage() || [];
    }

    addItem(product, quantity = 1){
        const existingItem = this.items.find(item => item.product.id === product.id);
        if(existingItem){
            existingItem.quantity+=quantity
        } else{
            this.items.push(new CartItem(product, quantity));
        }

        this.saveToLocalStorage();
    }

    saveToLocalStorage(){
        localStorage.setItem("cart", JSON.stringify(this.items));
    }

    removeItem(productId){
        this.items = this.items.filter(item => item.product.id !== productId);
    }

    getTotalItem(){
        return this.items.reduce((total, item) => total+item.quantity, 0);
    }

    getTotalPrice(){
        return this.items.reduce((total, item) => total+item.getTotalPrice(), 0);
    }

    LoadFromLocalStorage(){
        const data = localStorage.getItem("cart");
        if(!data) return null;
        const parsed = JSON.parse(data);
        return parsed.map(i => new CartItem(new Product(i.product.id, i.product.name, i.product.price), i.quantity));
    }
}

const products = [new Product(1, "laptop", 3200), new Product(2, "shirt", 10), new Product(3, "airpods", 20)];

const cart = new Cart();

const productList = document.getElementById("product-list");
const cartList = document.getElementById("cart-list");
const totalItemElement = document.getElementById("total-items");
const totalPriceElement = document.getElementById("total-price");

function RenderProducts() {
    productList.innerHTML = "";
    products.forEach(p => {
        const div = document.createElement("div");
        div.className = "card shadow rounded p-5";
        div.innerHTML = `<h3 class="font-bold">${p.name}</h3>
        <p>${p.price}</p>
        <button class="btn btn-primary mt-3">Add to cart</button>`;
        div.querySelector("button").addEventListener('click', () =>{
            cart.addItem(p, 1);
            RenderCart();
        })
        productList.appendChild(div);
    })
}

function RenderCart() {
    cartList.innerHTML = "";
    cart.items.forEach(i => {
        const div = document.createElement("div");
        div.className = "card shadow rounded p-5 flex justify-between items-center bg-white";
        div.innerHTML = `<div>
        <h3 class="font-bold">${i.product.name}</h3>
        <p>${i.product.price} x ${i.quantity}</p>
        <button class="btn btn-error btn-sm mt-3">Remove</button>
        </div>`
         div.querySelector("button").addEventListener('click', () =>{
            cart.removeItem(i.product.id);
            RenderCart();
        })
        cartList.appendChild(div);
    })
    totalItemElement.textContent = cart.getTotalItem();
    totalPriceElement.textContent = cart.getTotalPrice();
}

RenderProducts();
RenderCart();