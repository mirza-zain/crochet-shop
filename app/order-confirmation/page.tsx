import type { Metadata } from "next";
import { OrderConfirmationView } from "@/components/order-confirmation-view";

export const metadata: Metadata = {
  title: "Order confirmed",
  description: "Thank you for supporting handcrafted crochet kufis from breezeweave.",
};

export default function OrderConfirmationPage() {
  return <OrderConfirmationView />;
}
