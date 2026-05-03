import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import appCss from "../styles.css?url";
import { ToastHost } from "@/components/Toast";

function NotFoundComponent() {
  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="brand">404</div>
        <h2>page not found</h2>
        <Link to="/" className="btn">go home</Link>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Foodies — Order delicious food online" },
      { name: "description", content: "Browse our menu and order delicious food delivered to your door." },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" },
    ],
  }),
  shellComponent: RootShell,
  component: () => <Outlet />,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<ToastHost /><Scripts /></body>
    </html>
  );
}
