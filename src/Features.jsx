export default function Features() {
  const features = [
    ["🚚", "Free Shipping", "On orders above $50"],
    ["🔄", "Easy Returns", "30-day return policy"],
    ["🔒", "Secure Payment", "256-bit SSL encryption"],
    ["⭐", "Top Rated", "4.8 / 5 customer score"],
  ];

  return (
    <div className="features">
      {features.map(([icon, title, sub]) => (
        <div key={title} className="feature">
          <div className="feature-icon">{icon}</div>
          <div className="feature-title">{title}</div>
          <div className="feature-sub">{sub}</div>
        </div>
      ))}
    </div>
  );
}
