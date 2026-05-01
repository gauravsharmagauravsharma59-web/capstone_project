export default function Header({ totalItems, onCartClick, search, onSearchChange }) {
  return (
    <header className="header">
      <div className="header-top">
        <div className="logo">LUXMART</div>
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            placeholder="Search products…"
            value={search}
            onChange={e => onSearchChange(e.target.value)}
          />
        </div>
        <div className="header-actions">
          <span className="shipping-info">
            💰 Free shipping over <span className="price-tag">$50</span>
          </span>
          <button className="cart-btn" onClick={onCartClick}>
            🛒 Cart
            {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
          </button>
        </div>
      </div>
      <nav className="header-nav">
        {["Home", "Shop", "Deals", "New Arrivals", "Brands", "About Us", "Contact"].map(n => (
          <span key={n} className="nav-item">{n}</span>
        ))}
        <span className="nav-right">⭐ Reviews &nbsp;|&nbsp; 📦 Track Order</span>
      </nav>
    </header>
  );
}
