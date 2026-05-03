import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { useCart, useUser, logout } from "@/lib/store";

export function Header() {
  const cart = useCart();
  const user = useUser();
  const navigate = useNavigate();
  const loc = useLocation();
  const count = cart.reduce((n, i) => n + i.quantity, 0);

  const handleLogout = () => { logout(); navigate({ to: "/login" }); };
  const isActive = (path: string) => loc.pathname === path;

  return (
    <header className="header">
      <div className="flex">
        <Link to="/" className="logo">food<span>ies</span></Link>
        <nav className="navbar">
          <Link to="/" className={isActive("/") ? "active" : ""}>products</Link>
          <Link to="/cart" className={isActive("/cart") ? "active" : ""}>cart</Link>
        </nav>
        <Link to="/cart" className="cart-link">
          <i className="fas fa-shopping-cart" /> cart <span>{count}</span>
        </Link>
        {user ? (
          <>
            <span className="user-info"><i className="fas fa-user-circle" /> {user.username}</span>
            <button onClick={handleLogout} className="auth-btn logout">
              <i className="fas fa-sign-out-alt" /> logout
            </button>
          </>
        ) : (
          <Link to="/login" className="auth-btn">
            <i className="fas fa-sign-in-alt" /> login
          </Link>
        )}
      </div>
    </header>
  );
}
