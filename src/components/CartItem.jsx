import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "../features/CartSlice.jsx";
import Navbar from "./Navbar.jsx";

const money = (amount) => `$${amount.toFixed(2)}`;

export default function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <Navbar />
      <main className="cart-container">
        <header className="cart-heading"><p className="eyebrow">Your little indoor garden</p><h1>Shopping Cart</h1></header>
        {items.length === 0 ? (
          <section className="empty-cart">
            <span class="empty-cart-icon" aria-hidden="true">🪴</span>
            <h2>Your cart is ready to grow.</h2>
            <p>Explore our collection and find a plant to make your home feel even more like yours.</p>
            <Link to="/plants" className="button">Continue Shopping</Link>
          </section>
        ) : (
          <div className="cart-layout">
            <section className="cart-items" aria-label="Cart items">
              {items.map((item) => (
                <article className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} className="cart-item-image" />
                  <div className="cart-item-details">
                    <div className="cart-item-title"><div><h2>{item.name}</h2><p>Unit price · {money(item.price)}</p></div><strong>{money(item.price * item.quantity)}</strong></div>
                    <div className="cart-item-actions">
                      <div className="quantity-controls" aria-label={`${item.name} quantity`}>
                        <button type="button" aria-label={`Decrease ${item.name} quantity`} onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}>−</button>
                        <span aria-live="polite">{item.quantity}</span>
                        <button type="button" aria-label={`Increase ${item.name} quantity`} onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>+</button>
                      </div>
                      <button className="delete-btn" type="button" onClick={() => dispatch(removeItem(item.id))}>Remove</button>
                    </div>
                  </div>
                </article>
              ))}
            </section>
            <aside className="cart-summary">
              <h2>Order summary</h2>
              <p><span>Total items</span><strong>{itemCount}</strong></p>
              <p><span>Subtotal</span><strong>{money(total)}</strong></p>
              <div className="summary-total"><span>Total</span><strong>{money(total)}</strong></div>
              <button className="checkout-btn" type="button" onClick={() => window.alert("Coming Soon! Thank you for shopping at Paradise Nursery.")}>Checkout</button>
              <Link to="/plants" className="continue-shopping-link">Continue Shopping</Link>
            </aside>
          </div>
        )}
      </main>
      <footer className="site-footer">© {new Date().getFullYear()} Paradise Nursery · Grow a little joy.</footer>
    </>
  );
}
