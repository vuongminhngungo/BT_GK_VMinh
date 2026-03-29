"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { CartItem } from "@/types";

type AddItemPayload = Omit<CartItem, "quantity"> & { quantity?: number };

type CartState = {
  items: CartItem[];
  addItem: (item: AddItemPayload) => void;
  removeItem: (productId: string, color: string, size: string) => void;
  updateQuantity: (
    productId: string,
    color: string,
    size: string,
    quantity: number,
  ) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
};

function itemKey(productId: string, color: string, size: string) {
  return `${productId}__${color}__${size}`;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const quantity = item.quantity ?? 1;
        const key = itemKey(item.productId, item.color, item.size);

        set((state) => {
          const idx = state.items.findIndex(
            (row) => itemKey(row.productId, row.color, row.size) === key,
          );

          if (idx >= 0) {
            const nextItems = [...state.items];
            nextItems[idx] = {
              ...nextItems[idx],
              quantity: nextItems[idx].quantity + quantity,
            };
            return { items: nextItems };
          }

          return {
            items: [...state.items, { ...item, quantity }],
          };
        });
      },
      removeItem: (productId, color, size) =>
        set((state) => ({
          items: state.items.filter(
            (row) =>
              itemKey(row.productId, row.color, row.size) !==
              itemKey(productId, color, size),
          ),
        })),
      updateQuantity: (productId, color, size, quantity) =>
        set((state) => ({
          items: state.items
            .map((row) =>
              itemKey(row.productId, row.color, row.size) ===
              itemKey(productId, color, size)
                ? { ...row, quantity }
                : row,
            )
            .filter((row) => row.quantity > 0),
        })),
      clearCart: () => set({ items: [] }),
      totalItems: () => get().items.reduce((acc, row) => acc + row.quantity, 0),
      totalPrice: () =>
        get().items.reduce((acc, row) => acc + row.quantity * row.price, 0),
    }),
    {
      name: "fashion-viet-cart",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
