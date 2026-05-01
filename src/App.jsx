import { useState } from "react";
import "./App.css";
import Header from "./Header";
import Footer from "./Footer";
import Hero from "./Hero";
import Features from "./Features";
import ProductCard from "./ProductCard";

const products = [
  { id: 1, name: "Wireless Headphones", price: 129.99, rating: 4.5, reviews: 312, category: "Electronics", image: "🎧", badge: "Bestseller" },
  { id: 2, name: "Smart Watch Pro", price: 249.99, rating: 4.8, reviews: 189, category: "Electronics", image: "⌚", badge: "New" },
  { id: 3, name: "Running Sneakers", price: 89.99, rating: 4.3, reviews: 540, category: "Fashion", image: "👟", badge: "" },
  { id: 4, name: "Leather Handbag", price: 199.99, rating: 4.7, reviews: 203, category: "Fashion", image: "👜", badge: "Hot" },
  { id: 5, name: "Coffee Maker Deluxe", price: 74.99, rating: 4.4, reviews: 415, category: "Home", image: "☕", badge: "" },
  { id: 6, name: "Yoga Mat Premium", price: 49.99, rating: 4.6, reviews: 278, category: "Sports", image: "🧘", badge: "Sale" },
  { id: 7, name: "Novel Collection Box", price: 59.99, rating: 4.9, reviews: 90, category: "Books", image: "📚", badge: "" },
  { id: 8, name: "Portable Speaker", price: 69.99, rating: 4.2, reviews: 365, category: "Electronics", image: "🔊", badge: "" },
];

const categories = ["All", "Electronics", "Fashion", "Home", "Sports", "Books"];

export default function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const filtered = products.filter(p =>
    (activeCategory === "All" || p.category === activeCategory) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setToast(product.name);
    setTimeout(() => setToast(null), 2000);
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div className="root">
      <Header 
        totalItems={totalItems} 
        onCartClick={() => setCartOpen(true)} 
        search={search} 
        onSearchChange={setSearch} 
      />
      <Hero />
      <Features />

      {/* FILTER BAR */}
      <div className="filter-bar">
        <span className="filter-label">Filter by:</span>
        {categories.map(c => (
          <button
            key={c}
            className={`filter-btn ${activeCategory === c ? "active" : ""}`}
            onClick={() => setActiveCategory(c)}
          >
            {c}
          </button>
        ))}
        <span className="product-count">{filtered.length} product{filtered.length !== 1 ? "s" : ""} found</span>
      </div>

      {/* PRODUCT GRID */}
      <main className="grid">
        {filtered.length === 0 && (
          <div className="no-products">
            <div className="no-products-icon">🔍</div>
            <p>No products found. Try a different search or category.</p>
          </div>
        )}
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} onAddToCart={addToCart} />
        ))}
      </main>

      {/* CART DRAWER */}
      {cartOpen && (
        <div className="overlay" onClick={() => setCartOpen(false)}>
          <div className="drawer" onClick={e => e.stopPropagation()}>
            <div className="drawer-header">
              <div className="drawer-title">🛒 Your Cart</div>
              <button className="drawer-close" onClick={() => setCartOpen(false)}>×</button>
            </div>
            {cart.length === 0 ? (
              <div className="cart-empty">
                <div style={{ fontSize: "3rem" }}>🛒</div>
                <p>Your cart is empty</p>
              </div>
            ) : (
              <>
                {cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <span className="cart-item-img">{item.image}</span>
                    <div className="cart-item-info">
                      <div className="cart-item-name">{item.name}</div>
                      <div className="cart-item-price">${item.price.toFixed(2)} × {item.qty}</div>
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>✕</button>
                  </div>
                ))}
                <div className="cart-total-row">
                  <div className="cart-total">
                    <span>Total</span>
                    <span className="cart-total-price">${totalPrice.toFixed(2)}</span>
                  </div>
                </div>
                <button className="checkout-btn">Proceed to Checkout →</button>
              </>
            )}
          </div>
        </div>
      )}

      {/* TOAST */}
      {toast && <div className="toast">✅ "{toast}" added to cart!</div>}

      <Footer />
    </div>
  );
}