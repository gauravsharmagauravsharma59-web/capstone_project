function Stars({ rating }) {
  return (
    <span className="stars">
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
      <span className="rating-num">{rating.toFixed(1)}</span>
    </span>
  );
}

export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="card">
      {product.badge && <div className="badge">{product.badge}</div>}
      <div className="card-img">{product.image}</div>
      <div className="card-body">
        <div className="card-name">{product.name}</div>
        <div className="card-cat">{product.category}</div>
        <Stars rating={product.rating} />
        <div className="card-reviews">{product.reviews.toLocaleString()} reviews</div>
        <div className="card-meta">
          <span className="card-price">${product.price.toFixed(2)}</span>
          <button className="add-btn" onClick={() => onAddToCart(product)}>+ Add</button>
        </div>
      </div>
    </div>
  );
}
