import { useSyncExternalStore } from "react";
import food1 from "@/assets/foods/food-1.png";
import food2 from "@/assets/foods/food-2.png";
import food3 from "@/assets/foods/food-3.png";
import food4 from "@/assets/foods/food-4.png";
import food5 from "@/assets/foods/food-5.png";
import food6 from "@/assets/foods/food-6.png";

export type Product = { id: number; name: string; price: number; image: string };
export type CartItem = Product & { quantity: number };
export type User = { username: string; role: "admin" | "user" };

export const PRODUCTS: Product[] = [
  { id: 1, name: "Grilled Chicken Burger", price: 8.99, image: food1 },
  { id: 2, name: "Margherita Pizza", price: 12.99, image: food2 },
  { id: 3, name: "Caesar Salad", price: 6.49, image: food3 },
  { id: 4, name: "Beef Tacos (x3)", price: 9.99, image: food4 },
  { id: 5, name: "Spaghetti Carbonara", price: 11.49, image: food5 },
  { id: 6, name: "Chocolate Lava Cake", price: 5.99, image: food6 },
];

const isBrowser = typeof window !== "undefined";
const CART_KEY = "foodies_cart";
const USER_KEY = "foodies_user";
const USERS_KEY = "foodies_users";

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

function read<T>(key: string, fallback: T): T {
  if (!isBrowser) return fallback;
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) as T : fallback; } catch { return fallback; }
}
function write<T>(key: string, val: T) {
  if (!isBrowser) return;
  localStorage.setItem(key, JSON.stringify(val));
  emit();
}

// Cart
export function getCart(): CartItem[] { return read<CartItem[]>(CART_KEY, []); }
export function addToCart(p: Product): { ok: boolean; msg: string } {
  const cart = getCart();
  if (cart.find((i) => i.id === p.id)) return { ok: false, msg: "Product already in cart" };
  write(CART_KEY, [...cart, { ...p, quantity: 1 }]);
  return { ok: true, msg: "Added to cart" };
}
export function updateQty(id: number, qty: number) {
  write(CART_KEY, getCart().map((i) => (i.id === id ? { ...i, quantity: Math.max(1, qty) } : i)));
}
export function removeFromCart(id: number) { write(CART_KEY, getCart().filter((i) => i.id !== id)); }
export function clearCart() { write(CART_KEY, []); }

// Users / auth (client-only demo)
type StoredUser = { username: string; password: string; role: "admin" | "user" };
function getUsers(): StoredUser[] {
  const def: StoredUser[] = [{ username: "admin", password: "Admin@123", role: "admin" }];
  const stored = read<StoredUser[] | null>(USERS_KEY, null);
  if (!stored) { if (isBrowser) localStorage.setItem(USERS_KEY, JSON.stringify(def)); return def; }
  return stored;
}
export function getUser(): User | null { return read<User | null>(USER_KEY, null); }
export function login(username: string, password: string): { ok: boolean; error?: string } {
  const u = getUsers().find((x) => x.username.toLowerCase() === username.toLowerCase());
  if (!u) return { ok: false, error: "no account found with that username" };
  if (u.password !== password) return { ok: false, error: "incorrect password" };
  write(USER_KEY, { username: u.username, role: u.role });
  return { ok: true };
}
export function register(username: string, password: string): { ok: boolean; error?: string } {
  const users = getUsers();
  if (users.find((x) => x.username.toLowerCase() === username.toLowerCase()))
    return { ok: false, error: "username already taken" };
  const updated = [...users, { username, password, role: "user" as const }];
  if (isBrowser) localStorage.setItem(USERS_KEY, JSON.stringify(updated));
  write(USER_KEY, { username, role: "user" });
  return { ok: true };
}
export function logout() { if (isBrowser) localStorage.removeItem(USER_KEY); emit(); }

// Hooks
export const useCart = () => useSyncExternalStore(subscribe, getCart, () => [] as CartItem[]);
export const useUser = () => useSyncExternalStore(subscribe, getUser, () => null);
