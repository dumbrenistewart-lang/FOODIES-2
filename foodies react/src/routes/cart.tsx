import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { Header } from "@/components/Header";
import { useCart, useUser, updateQty, removeFromCart, clearCart } from "@/lib/store";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Shopping Cart — Foodies" }] }),
  component: CartPage,
});

function CartPage() {
  const user = useUser();
  const cart = useCart();
  const navigate = useNavigate();
  useEffect(() => { if (!user) navigate({ to: "/login" }); }, [user, navigate]);
  if (!user) return null;

  const grandTotal = cart.reduce((n, i) => n + i.price * i.quantity, 0);

  return (
    <>
      <Header />
      <div className="container">
        <section className="shopping-cart">
          <h1 className="heading">shopping cart</h1>
          <table>
            <thead>
              <tr>
                <th>image</th><th>name</th><th>price</th><th>quantity</th><th>total</th><th>action</th>
              </tr>
            </thead>
            <tbody>
              {cart.length === 0 && (
                <tr><td colSpan={6} style={{ padding: "3rem", fontSize: "1.8rem" }}>your cart is empty</td></tr>
              )}
              {cart.map((i) => (
                <tr key={i.id}>
                  <td><img src={i.image} alt={i.name} /></td>
                  <td>{i.name}</td>
                  <td>${i.price.toFixed(2)}</td>
                  <td>
                    <input
                      type="number" min={1} className="qty" value={i.quantity}
                      onChange={(e) => updateQty(i.id, parseInt(e.target.value) || 1)}
                    />
                  </td>
                  <td>${(i.price * i.quantity).toFixed(2)}</td>
                  <td>
                    <button className="delete-btn" style={{ width: "auto", padding: ".6rem 1.2rem" }}
                      onClick={() => { if (confirm("remove item?")) removeFromCart(i.id); }}>
                      <i className="fas fa-trash" /> remove
                    </button>
                  </td>
                </tr>
              ))}
              {cart.length > 0 && (
                <tr className="table-bottom">
                  <td><Link to="/" className="option-btn" style={{ width: "auto", padding: ".8rem 1.4rem" }}>continue shopping</Link></td>
                  <td colSpan={3}>grand total</td>
                  <td>${grandTotal.toFixed(2)}</td>
                  <td>
                    <button className="delete-btn" style={{ width: "auto", padding: ".6rem 1.2rem" }}
                      onClick={() => { if (confirm("clear all?")) clearCart(); }}>
                      <i className="fas fa-trash" /> delete all
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <div className="checkout-btn">
            <Link to="/checkout" className={`btn ${grandTotal > 0 ? "" : "disabled"}`}>proceed to checkout</Link>
          </div>
        </section>
      </div>
    </>
  );
}
