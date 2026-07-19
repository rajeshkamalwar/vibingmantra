export interface CommerceProduct {
  id: string;
  price: number;
  stock: number;
  active?: number | boolean;
}

export interface CheckoutInput {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  postalCode: string;
  giftNote: string;
  ritualWrapping: boolean;
  items: Array<{ productId: string; quantity: number }>;
}

export interface CreatedOrder {
  orderNumber: string;
  subtotal: number;
  shipping: number;
  wrapping: number;
  total: number;
  status: string;
  paymentMethod: "cod";
}

const apiBase = import.meta.env?.VITE_COMMERCE_API_URL || "/api";

export function mergeCatalogProducts<T extends { id: string; price: number; stock?: number }>(
  catalog: T[],
  commercialProducts: CommerceProduct[],
): T[] {
  const byId = new Map(commercialProducts.map((product) => [product.id, product]));
  return catalog.map((product) => {
    const commercial = byId.get(product.id);
    return commercial
      ? { ...product, price: commercial.price, stock: commercial.active === 0 ? 0 : commercial.stock }
      : product;
  });
}

export function validateOrderInput(input: Partial<CheckoutInput>): asserts input is CheckoutInput {
  if (!input.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
    throw new Error("Enter a valid email address.");
  }
  if (!input.phone || !/^[0-9+() -]{8,24}$/.test(input.phone)) {
    throw new Error("Enter a valid phone number.");
  }
  if (!input.postalCode || !/^[1-9][0-9]{5}$/.test(input.postalCode)) {
    throw new Error("Enter a valid six-digit Indian PIN code.");
  }
  if (!input.items?.length) {
    throw new Error("Your cart is empty.");
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${apiBase}${path}`, {
    ...init,
    signal: init?.signal ?? AbortSignal.timeout(8000),
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  const body = await response.json().catch(() => null) as { error?: { message?: string } } | null;
  if (!response.ok) {
    throw new Error(body?.error?.message || "The order service is temporarily unavailable.");
  }
  return body as T;
}

export async function fetchCommerceProducts(): Promise<CommerceProduct[]> {
  const body = await request<{ products?: unknown }>("/products");
  if (!Array.isArray(body.products)) {
    throw new Error("The catalog response is invalid.");
  }
  return body.products.filter((product): product is CommerceProduct => {
    if (!product || typeof product !== "object") return false;
    const value = product as Partial<CommerceProduct>;
    return typeof value.id === "string"
      && Number.isInteger(value.price)
      && Number.isInteger(value.stock)
      && value.price! >= 0
      && value.stock! >= 0;
  });
}

export async function createOrder(input: CheckoutInput): Promise<CreatedOrder> {
  validateOrderInput(input);
  const body = await request<{ order?: CreatedOrder }>("/orders", {
    method: "POST",
    body: JSON.stringify(input),
  });
  if (!body.order?.orderNumber || body.order.paymentMethod !== "cod") {
    throw new Error("The order response is invalid.");
  }
  return body.order;
}
