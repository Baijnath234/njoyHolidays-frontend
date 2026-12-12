"use client";

import { useBooking } from "@/hooks/useBooking";
import Image from "@/components/common/AppImage";
import { Minus, Plus, Trash2 } from "lucide-react";

export function BookingCart() {
  const { bookings, removeBooking, updateQuantity, totalPrice } = useBooking();

  if (bookings.length === 0) {
    return (
      <div className="text-center py-10">
        <h2 className="text-xl font-bold mb-2">No packages in cart</h2>
        <p className="text-sm text-[var(--text-muted)]">
          Add packages or trips to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-sm p-6">
      <h2 className="text-xl font-bold mb-5 text-[var(--text-primary)]">
        Selected Packages ({bookings.length})
      </h2>

      <div className="space-y-4 mb-6">
        {bookings.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4 flex gap-3.5 items-start"
          >
            <div className="relative w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden bg-slate-200">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-sm text-[var(--text-primary)] line-clamp-1">
                {item.title}
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                {item.duration}
              </p>
              <p className="font-bold text-sm text-[var(--brand-primary)] mt-2">
                ₹{(item.price * item.quantity).toLocaleString()}
                <span className="text-xs font-normal text-[var(--text-muted)]">
                  {" "}
                  (₹{item.price.toLocaleString()} × {item.quantity})
                </span>
              </p>

              <div className="flex items-center justify-between mt-3">
                <div className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-1">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-1 rounded hover:bg-[var(--surface-subtle)] cursor-pointer"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-6 text-center text-xs font-bold">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-1 rounded hover:bg-[var(--surface-subtle)] cursor-pointer"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => removeBooking(item.id)}
                  aria-label={`Remove ${item.title}`}
                  className="p-1.5 text-rose-500 hover:bg-rose-500/10 rounded-lg transition cursor-pointer"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Price Summary */}
      <div className="rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] p-4 space-y-2 text-sm">
        <div className="flex justify-between items-center text-[var(--text-secondary)]">
          <span>Subtotal</span>
          <span className="font-semibold">₹{totalPrice.toLocaleString()}</span>
        </div>
        <div className="flex justify-between items-center text-[var(--text-secondary)]">
          <span>Estimated GST / Tax (10%)</span>
          <span className="font-semibold">
            ₹{Math.round(totalPrice * 0.1).toLocaleString()}
          </span>
        </div>
        <div className="flex justify-between items-center text-base font-extrabold border-t border-[var(--border-subtle)] pt-2.5 mt-2 text-[var(--text-primary)]">
          <span>Total Payable</span>
          <span className="text-[var(--brand-primary)]">
            ₹{Math.round(totalPrice * 1.1).toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}
