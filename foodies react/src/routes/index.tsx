import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { Header } from "@/components/Header";
import { PRODUCTS, addToCart, useUser } from "@/lib/store";
import { toast } from "@/components/Toast";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Products — Foodies" },
      { name: "description", content: "Browse our latest food products and add them to your cart." },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const user = useUser();
  const navigate = useNavigate();
  useEffect(() => { if (!user) navigate({ to: "/login" }); }, [user, navigate]);
  if (!user) return null;

  const handleAdd = (p: typeof PRODUCTS[number]) => {
    const r = addToCart(p);
    toast(r.msg);
  };

  return (
    <>
      <Header />
      <div className="container">
        <section className="products">
          <h1 className="heading">latest products</h1>
          <div className="box-container">
            {PRODUCTS.map((p) => (
              <div key={p.id} className="box">
                <img src={p.image} alt={p.name} />
                <h3>{p.name}</h3>
                <div className="price">${p.price.toFixed(2)}</div>
                <button className="btn" onClick={() => handleAdd(p)}>add to cart</button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
