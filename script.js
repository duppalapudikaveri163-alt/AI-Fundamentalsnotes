const toys = [
  { id: 1, name: "Soft Teddy Bear", age: "0-2", price: 299, emoji: "🧸" },
  { id: 2, name: "Rattle Set", age: "0-2", price: 149, emoji: "🪇" },
  { id: 3, name: "Stacking Rings", age: "0-2", price: 249, emoji: "🔴" },
  { id: 4, name: "Toy Car", age: "3-5", price: 199, emoji: "🚗" },
  { id: 5, name: "Building Blocks", age: "3-5", price: 399, emoji: "🧱" },
  { id: 6, name: "Doll House", age: "3-5", price: 799, emoji: "🏠" },
  { id: 7, name: "Puzzle Game", age: "6-8", price: 349, emoji: "🧩" },
  { id: 8, name: "Remote Control Car", age: "6-8", price: 999, emoji: "🏎️" },
  { id: 9, name: "Art and Craft Kit", age: "6-8", price: 499, emoji: "🎨" },
  { id: 10, name: "Chess Board", age: "9+", price: 449, emoji: "♟️" },
  { id: 11, name: "Science Kit", age: "9+", price: 899, emoji: "🔬" },
  { id: 12, name: "Robot Kit", age: "9+", price: 1499, emoji: "🤖" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function showToys(age) {
  const list = document.getElementById("product-list");
  list.innerHTML = "";

  const filtered = age === "all" ? toys : toys.filter(t => t.age === age);

  filtered.forEach(toy => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="emoji">${toy.emoji}</div>
      <h3>${toy.name}</h3>
      <p class="age">Age: ${toy.age} years</p>
      <p class="price">₹${toy.price}</p>
      <button onclick="addToCart(${toy.id})">Add to cart</button>
    `;
    list.appendChild(card);
  });
}

function addToCart(id) {
  const toy = toys.find(t => t.id === id);
  cart.push(toy);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(toy.name + " added to cart!");
}

function updateCartCount() {
  const count = document.getElementById("cart-count");
  if (count) {
    count.textContent = cart.length;
  }
}

document.querySelectorAll(".cat-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    showToys(btn.dataset.age);
  });
});

showToys("all");
updateCartCount();
