"use client";

import { ShoppingCart } from "lucide-react";

interface AddCartButtonProps {
  onAddToCart: () => void;
  disabled?: boolean;
  loading?: boolean;
}

export default function AddCartButton({
  onAddToCart,
  disabled = false,
  loading = false,
}: AddCartButtonProps) {
  return (
    <button
      type="button"
      onClick={onAddToCart}
      disabled={disabled || loading}
      className="
        bg-gray-100
        text-black
        border border-gray-200
        py-3.5
        rounded-xl
        font-bold
        flex items-center justify-center gap-2
        cursor-pointer
        transition
        hover:bg-gray-200
        active:scale-95
        disabled:bg-gray-200
        disabled:text-gray-400
        disabled:cursor-not-allowed
      "
    >
      <ShoppingCart className="w-4 h-4" />

      {loading ? "Agregando..." : "Agregar al carrito"}
    </button>
  );
}