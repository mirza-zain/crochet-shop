"use server";

import { getProductById } from "@/lib/products";
import { listPromoCodes } from "@/lib/db";
import type {
  OrderConfirmation,
  CheckoutFormValues,
  CheckoutRequest,
  PlaceOrderResult,
} from "@/lib/checkout";
import type { OrderRow } from "@/lib/db";

function validateForm(form: CheckoutFormValues): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (!form.firstName.trim()) errors.firstName = "First name is required.";
  if (!form.lastName.trim()) errors.lastName = "Last name is required.";
  if (!form.address.trim()) errors.address = "Street address is required.";
  if (!form.city.trim()) errors.city = "City is required.";
  if (!form.region.trim()) errors.region = "State or region is required.";
  if (!form.postalCode.trim()) errors.postalCode = "Postal code is required.";
  if (!form.country.trim()) errors.country = "Country is required.";
  return errors;
}

export async function placeOrder(request: CheckoutRequest): Promise<PlaceOrderResult> {
  const fieldErrors = validateForm(request.form);
  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      message: "Please check the highlighted fields and try again.",
      fieldErrors,
    };
  }

  if (!Array.isArray(request.items) || request.items.length === 0) {
    return { ok: false, message: "Your bag is empty." };
  }

  const lines = [];
  for (const item of request.items) {
    const product = getProductById(item.productId);
    if (!product) {
      return { ok: false, message: "One of the kufis in your bag is no longer available." };
    }
    if (!product.sizes.includes(item.size)) {
      return { ok: false, message: `Invalid size selected for ${product.name}.` };
    }
    const quantity = Number(item.quantity);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      return { ok: false, message: `Invalid quantity for ${product.name}.` };
    }
    lines.push({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image,
      shadeName: product.shadeName,
      size: item.size,
      quantity,
      unitPrice: product.price,
    });
  }

  const subtotal = lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);

  let discount = 0;
  let promoCode: string | null = null;
  if (request.promoCode) {
    const code = request.promoCode.trim().toUpperCase();
    const promo = (await listPromoCodes()).find((item) => item.code === code);
    if (!promo) {
      return { ok: false, message: "That promo code isn't recognized." };
    }
    discount = Math.round((subtotal * promo.percentOff) / 100);
    promoCode = code;
  }

  // Shipping cost comes from the settings table (default 250).
  const { getShippingCost } = await import("@/lib/db");
  const shipping = await getShippingCost();
  const total = Math.max(0, subtotal - discount) + shipping;

  const form = request.form;
  const order: OrderConfirmation = {
    orderNumber: `LL-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    email: form.email.trim(),
    fullName: `${form.firstName.trim()} ${form.lastName.trim()}`,
    addressLine: [form.address.trim(), form.apartment.trim()].filter(Boolean).join(", "),
    cityLine: [form.city.trim(), form.region.trim(), form.postalCode.trim(), form.country.trim()]
      .filter(Boolean)
      .join(", "),
    giftNote: form.giftNote.trim(),
    lines,
    subtotal,
    discount,
    promoCode,
    shipping,
    total,
  };

  const { saveOrder } = await import("@/lib/db");
  const orderRow: Omit<OrderRow, "id"> = {
    orderNumber: order.orderNumber,
    email: order.email,
    fullName: order.fullName,
    addressLine: order.addressLine,
    cityLine: order.cityLine,
    giftNote: order.giftNote,
    lines: order.lines,
    subtotal: order.subtotal,
    discount: order.discount,
    promoCode: order.promoCode,
    shipping: order.shipping,
    total: order.total,
    createdAt: new Date().toISOString(),
  };
  await saveOrder(orderRow);

  return { ok: true, order };
}
