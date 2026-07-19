import type { Product } from "../data/products";

export interface StoredCartItem {
  product: Product;
  quantity: number;
}

interface StorageLike {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
}

export const readStorage = (storage: StorageLike, key: string): string | null => {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
};

export const writeStorage = (storage: StorageLike, key: string, value: string): boolean => {
  try {
    storage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
};

const isProduct = (value: unknown): value is Product => {
  if (!value || typeof value !== "object") return false;
  const product = value as Partial<Product>;
  return (
    typeof product.id === "string" &&
    typeof product.slug === "string" &&
    typeof product.name === "string" &&
    typeof product.category === "string" &&
    typeof product.price === "number" &&
    Number.isFinite(product.price) &&
    Array.isArray(product.images)
  );
};

export const parseStoredCart = (raw: string | null): StoredCartItem[] => {
  if (!raw) return [];
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [];
    return value.filter(
      (item): item is StoredCartItem =>
        Boolean(item) &&
        typeof item === "object" &&
        isProduct((item as Partial<StoredCartItem>).product) &&
        Number.isInteger((item as Partial<StoredCartItem>).quantity) &&
        Number((item as Partial<StoredCartItem>).quantity) > 0
    );
  } catch {
    return [];
  }
};

export const parseStoredWishlist = (raw: string | null): string[] => {
  if (!raw) return [];
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value)
      ? [...new Set(value.filter((id): id is string => typeof id === "string" && id.length > 0))]
      : [];
  } catch {
    return [];
  }
};

export const toggleWishlist = (ids: string[], productId: string): string[] =>
  ids.includes(productId) ? ids.filter((id) => id !== productId) : [...ids, productId];

export const matchesProductSearch = (product: Product, query: string): boolean => {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;
  return [product.name, product.category, product.description, ...product.intention]
    .join(" ")
    .toLowerCase()
    .includes(normalized);
};

export const buildMailto = (to: string, subject: string, body: string): string =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const buildOrderRequest = (
  items: StoredCartItem[],
  total: number,
  giftNote: string,
  ritualWrapping: boolean
): string => {
  const lines = items.map(
    ({ product, quantity }) => `- ${product.name} x ${quantity} = INR ${product.price * quantity}`
  );
  return [
    "Order request from the Vibing Mantra website",
    "",
    ...lines,
    "",
    `Ritual wrapping: ${ritualWrapping ? "Yes" : "No"}`,
    `Gift note: ${giftNote.trim() || "None"}`,
    `Total shown on website: INR ${total}`,
    "",
    "Please reply with availability, delivery details, and payment instructions."
  ].join("\n");
};
