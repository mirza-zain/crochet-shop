import { listOrders } from "@/lib/db";
import { deleteOrder } from "@/app/admin/actions";

export async function OrdersSection() {
  const orders = await listOrders();

  return (
    <section>
      <h2 className="font-display text-2xl font-semibold text-espresso">Orders</h2>
      <p className="mt-1 text-sm text-cocoa">Demo checkout orders. Delete an order to remove it.</p>

      {orders.length === 0 && (
        <p className="mt-4 text-sm text-cocoa">No orders yet.</p>
      )}

      {orders.map((order) => (
        <div key={order.id} className="mt-6 rounded-2xl border border-line bg-paper p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold text-espresso">{order.orderNumber}</p>
              <p className="text-xs text-cocoa">
                {order.email} · {order.createdAt.slice(0, 10)}
              </p>
            </div>
            <form action={deleteOrder}>
              <input type="hidden" name="id" value={order.id} />
              <button
                type="submit"
                className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-cocoa transition-colors hover:border-terracotta hover:text-terracotta"
              >
                Delete
              </button>
            </form>
          </div>
          <ul className="mt-3 space-y-1 text-sm text-cocoa">
            {order.lines.map((line, i) => (
              <li key={i}>
                {line.quantity} × {line.name} ({line.size}) — {line.unitPrice * line.quantity} Rs.
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm font-medium text-espresso">
            Total: {order.total} Rs.
            {order.discount > 0 ? ` (discount ${order.discount} Rs.)` : ""}
            {" · shipping "}{order.shipping} Rs.
          </p>
        </div>
      ))}
    </section>
  );
}
