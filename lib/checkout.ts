export type CheckoutItem = {
  productId: string;
  size: string;
  quantity: number;
};

export type CheckoutFormValues = {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  apartment: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  giftNote: string;
};

export type CheckoutRequest = {
  items: CheckoutItem[];
  promoCode?: string;
  form: CheckoutFormValues;
};

export type OrderLine = {
  productId: string;
  slug: string;
  name: string;
  image: string;
  shadeName: string;
  size: string;
  quantity: number;
  unitPrice: number;
};

export type OrderConfirmation = {
  orderNumber: string;
  email: string;
  fullName: string;
  addressLine: string;
  cityLine: string;
  giftNote: string;
  lines: OrderLine[];
  subtotal: number;
  discount: number;
  promoCode: string | null;
  shipping: number;
  total: number;
};

export type PlaceOrderResult =
  | { ok: true; order: OrderConfirmation }
  | { ok: false; message: string; fieldErrors?: Record<string, string> };
