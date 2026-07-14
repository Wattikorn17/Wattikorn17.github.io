const products = [
  {
    id: 1,
    name: "ส้มตำ",
    price: 40,
    category: "อาหาร",
    image: "img/ส้มตำ.jpg"
  },
  {
    id: 2,
    name: "ข้าวไก่เทอริยากิ",
    price: 70,
    category: "อาหาร",
    image: "img/ข้าวไก่เทอริยากิ.jpg"
  },
  {
    id: 3,
    name: "มาม่าเผ็ดเกาหลี",
    price: 75,
    category: "อาหาร",
    image: "img/มาม่าเผ็ดเกาหลี.jpg"
  },
  {
    id: 4,
    name: "ข้าวไข่เจียวทรงเครื่อง",
    price: 40,
    category: "อาหาร",
    image: "img/ข้าวไข่เจียวทรงเครื่อง.jpg"
  },
  {
    id: 5,
    name: "ชาไทย",
    price: 30,
    category: "เครื่องดื่ม",
    image: "img/ชาไทย.jpg"
  },
  {
    id: 6,
    name: "มอคค่า",
    price: 40,
    category: "เครื่องดื่ม",
    image: "img/มอคค่า.jpg"
  },
  {
    id: 7,
    name: "อเมริกาโน่",
    price: 45,
    category: "เครื่องดื่ม",
    image: "img/อเมริกาโน่.jpg"
  },
  {
    id: 8,
    name: "ชานมไข่มุก",
    price: 35,
    category: "เครื่องดื่ม",
    image: "img/ชานมไข่มุก.jpg"
  },
    {
    id: 9,

    name: "ไอสกรีม",
    price: 20,
    category: "ของหวาน",
    image: "img/ไอสกรีม.jpg"
  },
  {
    id: 10,
    name: "ขนมปังปิ๊ง",
    price: 25,
    category: "ของหวาน",
    image: "img/ขนมปังปิ๊ง.jpg"
  },
  {
    id: 11,
    name: "โรตี",
    price: 10,
    category: "ของหวาน",
    image: "img/โรตี.jpg"
  },
  {
    id: 12,
    name: "ขนมครก",
    price: 20,
    category: "ของหวาน",
    image: "img/ขนมครก.jpg"
  },
  {
    id: 13,
    name: "bigmag",
    price: 299,
    category: "เซ็ตอิ่มคุ้ม",
    image: "img/bigmag.jpg"
  },
  {
    id: 14,
    name: "ไก่ย่าง5ดาว",
    price: 169,
    category: "เซ็ตอิ่มคุ้ม",
    image: "img/ไก่ย่าง5ดาว.jpg"
  },
  {
    id: 15,
    name: "พิซซ่า",
    price: 299,
    category: "เซ็ตอิ่มคุ้ม",
    image: "img/พิซซ่า.jpg"
  },
  {
    id: 16,
    name: "kfc",
    price: 149,
    category: "เซ็ตอิ่มคุ้ม",
    image: "img/kfc.jpg"
  }
];


let cart = JSON.parse(localStorage.getItem("cart")) || [];
let currentCategory = "ทั้งหมด";
let keyword = "";


function renderProducts(data) {
  const productDiv = document.getElementById("products");
  productDiv.innerHTML = "";
  if (data.length === 0) {
    productDiv.innerHTML = `
      <h2 style="grid-column:1/-1;text-align:center;">
      ไม่พบสินค้า
      </h2>
    `;
    return;
  }


  data.forEach(product => {
    productDiv.innerHTML += `
      <div class="product">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p class="price">
          ${product.price.toLocaleString()} บาท
        </p>
        <button onclick="addToCart(${product.id})">
          เพิ่มลงตะกร้า
        </button>
      </div>
    `;
  });
}


function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const item = cart.find(p => p.id === id);
  if (item) {
    item.qty++;
  } else {
    cart.push({
      ...product,
      qty: 1
    });
  }
  updateCart();
}


function updateCart() {
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    cartItems.innerHTML += `
    <div class="cart-item">
        <div class="cart-info">
            <img src="${item.image}" width="60">
            <div>
                <strong>${item.name}</strong>
                <br>
                ${item.price.toLocaleString()} บาท
            </div>
        </div>
        <div>
            <button class="qty-btn"
            onclick="changeQty(${item.id},-1)">
            -
            </button>


            <span>${item.qty}</span>
            <button class="qty-btn"
            onclick="changeQty(${item.id},1)">
            +
            </button>


            <button class="qty-btn remove"
            onclick="removeItem(${item.id})">
            ×
            </button>
        </div>
    </div>
    `;
  });


  document.getElementById("total-price").innerText =
    total.toLocaleString();
  document.getElementById("cart-count").innerText =
    cart.reduce((sum, item) => sum + item.qty, 0);
  localStorage.setItem("cart", JSON.stringify(cart));


}


function changeQty(id, value) {
  const item = cart.find(p => p.id === id);
  if (!item) return;
  item.qty += value;
  if (item.qty <= 0) {
    cart = cart.filter(p => p.id !== id);
  }
  updateCart();
}


function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}


function filterProducts(category) {
  currentCategory = category;
  applyFilter();
}


function applyFilter() {
  let data = [...products];
  if (currentCategory !== "ทั้งหมด") {
    data = data.filter(
      p => p.category === currentCategory
    );
  }


  if (keyword !== "") {
    data = data.filter(
      p => p.name.toLowerCase().includes(keyword)
    );
  }
  renderProducts(data);
}


document
.getElementById("search")
.addEventListener("keyup", function(e){
  keyword = e.target.value.toLowerCase();
  applyFilter();
});


updateCart();
renderProducts(products);


