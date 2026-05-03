import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, FormEvent } from "react";
import { Header } from "@/components/Header";
import { useCart, useUser, clearCart } from "@/lib/store";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — Foodies" }] }),
  component: CheckoutPage,
});

type Order = {
  name: string; number: string; email: string; method: string;
  flat: string; street: string; city: string; state: string; country: string; pin_code: string;
  total_products: string; total_price: number;
};

function CheckoutPage() {
  const user = useUser();
  const cart = useCart();
  const navigate = useNavigate();
  const [placed, setPlaced] = useState<Order | null>(null);

  useEffect(() => { if (!user) navigate({ to: "/login" }); }, [user, navigate]);
  if (!user) return null;

  const grandTotal = cart.reduce((n, i) => n + i.price * i.quantity, 0);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const fd = new FormData(e.currentTarget);
    const order: Order = {
      name: fd.get("name") as string, number: fd.get("number") as string,
      email: fd.get("email") as string, method: fd.get("method") as string,
      flat: fd.get("flat") as string, street: fd.get("street") as string,
      city: fd.get("city") as string, state: fd.get("state") as string,
      country: fd.get("country") as string, pin_code: fd.get("pin_code") as string,
      total_products: cart.map((i) => `${i.name} (${i.quantity})`).join(", "),
      total_price: grandTotal,
    };
    setPlaced(order);
    clearCart();
  };

  if (placed) {
    return (
      <>
        <Header />
        <div className="container">
          <div className="order-success">
            <h3>thank you for shopping!</h3>
            <p><span>{placed.total_products}</span></p>
            <p className="total">total: ${placed.total_price.toFixed(2)}</p>
            <hr style={{ margin: "1.5rem 0", border: 0, borderTop: "1px solid var(--border)" }} />
            <p>your name: <span>{placed.name}</span></p>
            <p>your number: <span>{placed.number}</span></p>
            <p>your email: <span>{placed.email}</span></p>
            <p>address: <span>{placed.flat}, {placed.street}, {placed.city}, {placed.state}, {placed.country} - {placed.pin_code}</span></p>
            <p>payment: <span>{placed.method}</span></p>
            <p><em>(*pay when product arrives*)</em></p>
            <Link to="/" className="btn" style={{ marginTop: "2rem" }}>continue shopping</Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="container">
        <section className="checkout-form">
          <h1 className="heading">complete your order</h1>
          <form onSubmit={handleSubmit}>
            <div className="display-order">
              {cart.length > 0 ? cart.map((i) => (
                <span key={i.id}>{i.name} ({i.quantity})</span>
              )) : <span>your cart is empty!</span>}
              <span className="grand-total">grand total: ${grandTotal.toFixed(2)}</span>
            </div>
            <div className="flex">
              <div className="inputBox"><span>your name</span><input name="name" required placeholder="enter your name" /></div>
              <div className="inputBox"><span>your number</span><input name="number" type="tel" required placeholder="enter your number" /></div>
              <div className="inputBox"><span>your email</span><input name="email" type="email" required placeholder="enter your email" /></div>
              <div className="inputBox"><span>payment method</span>
                <select name="method" defaultValue="cash on delivery">
                  <option value="cash on delivery">cash on delivery</option>
                  <option value="credit card">credit card</option>
                  <option value="paypal">paypal</option>
                </select>
              </div>
              <div className="inputBox"><span>address line 1</span><input name="flat" required placeholder="e.g. flat no." /></div>
              <div className="inputBox"><span>address line 2</span><input name="street" required placeholder="e.g. street name" /></div>
              <div className="inputBox"><span>city</span><input name="city" required placeholder="e.g. mumbai" /></div>
              <div className="inputBox"><span>state</span><input name="state" required placeholder="e.g. maharashtra" /></div>
              <div className="inputBox"><span>country</span><input name="country" required placeholder="e.g. india" /></div>
              <div className="inputBox"><span>pin code</span><input name="pin_code" required placeholder="e.g. 123456" /></div>
            </div>
            <button type="submit" className="btn" style={{ marginTop: "2rem" }}
              disabled={cart.length === 0}>order now</button>
          </form>
        </section>
      </div>
    </>
  );
}
