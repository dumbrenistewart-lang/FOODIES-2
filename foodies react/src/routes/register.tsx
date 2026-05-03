import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, FormEvent } from "react";
import { useUser, register } from "@/lib/store";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Register — Foodies" }] }),
  component: RegisterPage,
});

function RegisterPage() {
  const user = useUser();
  const navigate = useNavigate();
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => { if (user) navigate({ to: "/" }); }, [user, navigate]);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const username = (fd.get("username") as string).trim();
    const password = fd.get("password") as string;
    const confirm = fd.get("confirm") as string;
    const errs: string[] = [];
    if (username.length < 3) errs.push("username must be at least 3 characters");
    if (password.length < 6) errs.push("password must be at least 6 characters");
    if (password !== confirm) errs.push("passwords do not match");
    if (errs.length) return setErrors(errs);
    const r = register(username, password);
    if (!r.ok) setErrors([r.error!]);
    else navigate({ to: "/" });
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="brand">foodies</div>
        <h2>create your account</h2>
        {errors.length > 0 && (
          <ul className="error-list">{errors.map((e, i) => <li key={i}>{e}</li>)}</ul>
        )}
        <form onSubmit={submit}>
          <div className="field"><i className="fas fa-user" /><input name="username" placeholder="username" required /></div>
          <div className="field"><i className="fas fa-lock" /><input name="password" type="password" placeholder="password" required /></div>
          <div className="field"><i className="fas fa-lock" /><input name="confirm" type="password" placeholder="confirm password" required /></div>
          <button type="submit" className="btn">register</button>
        </form>
        <p className="alt-link">already have an account? <Link to="/login">sign in</Link></p>
      </div>
    </div>
  );
}
