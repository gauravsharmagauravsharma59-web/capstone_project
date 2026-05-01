export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div className="footer-logo">LUXMART</div>
          <p className="footer-about">
            Premium ecommerce destination for curated products across all categories.
          </p>
        </div>
        <div>
          <div className="footer-heading">Quick Links</div>
          {["Home", "Shop Now", "New Arrivals", "Deals & Offers", "Our Story"].map(l => (
            <span key={l} className="footer-link">{l}</span>
          ))}
        </div>
        <div>
          <div className="footer-heading">Customer Care</div>
          {["My Account", "Track My Order", "Returns & Refunds", "FAQs", "Reviews"].map(l => (
            <span key={l} className="footer-link">{l}</span>
          ))}
        </div>
        <div>
          <div className="footer-heading">Contact Us</div>
          <div className="footer-contact">
            <div>📍 123 Commerce Street,</div>
            <div>&nbsp;&nbsp;&nbsp;New York, NY 10001</div>
            <div>📞 +1 (800) 555-LUXMART</div>
            <div>✉️ support@luxmart.com</div>
            <div>🕘 Mon – Fri: 9AM – 6PM EST</div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        © 2025 LuxMart. All rights reserved. &nbsp;|&nbsp; Privacy Policy &nbsp;|&nbsp; Terms of Service
      </div>
    </footer>
  );
}
