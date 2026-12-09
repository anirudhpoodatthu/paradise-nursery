import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Navbar() {
  const count = useSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  );

  return (
    <nav className="navbar" aria-label="Main navigation">
      <Link to="/" className="nav-brand">Paradise <span>Nursery</span></Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/plants">Plants</Link>
        <Link to="/cart" className="cart-link" aria-label={`Cart, ${count} items`}>
          <span aria-hidden="true">🛒</span> Cart <span className="cart-count">{count}</span>
        </Link>
      </div>
    </nav>
  );
}
