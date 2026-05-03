import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, FormEvent } from "react";
import { useUser, login } from "@/lib/store";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Login — Foodies" }] }),
  component: LoginPage,
});

function LoginPage() {
  const user = useUser();
  const navigate = useNavigate();
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => { if (user) navigate({ to: "/" }); }, [user, navigate]);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const username = (fd.get("username") as string).trim();
    const password = fd.get("password") as string;
    const errs: string[] = [];
    if (!username) errs.push("username is required");
    if (!password) errs.push("password is required");
    if (errs.length) return setErrors(errs);
    const r = login(username, password);
    if (!r.ok) setErrors([r.error!]);
    else navigate({ to: "/" });
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="brand">foodies</div>
        <h2>sign in to your account</h2>
        {errors.length > 0 && (
          <ul className="error-list">{errors.map((e, i) => <li key={i}>{e}</li>)}</ul>
        )}
        <form onSubmit={submit}>
          <div className="field"><i className="fas fa-user" /><input name="username" placeholder="username" required /></div>
          <div className="field"><i className="fas fa-lock" /><input name="password" type="password" placeholder="password" required /></div>
          <button type="submit" className="btn">login</button>
        </form>
        <p className="alt-link">don't have an account? <Link to="/register">register here</Link></p>
        <p className="alt-link" style={{ marginTop: ".5rem", fontSize: "1.2rem" }}>demo admin: admin / Admin@123</p>
      </div>
    </div>
  );
}
