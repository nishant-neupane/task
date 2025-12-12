"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { ShoppingCart, Minus, Plus, Trash2 } from "lucide-react";
import Toast from "@/components/reuseable/Toast";

const Page = () => {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    getSubtotal,
    getTax,
    getTotal,
    isLoaded,
  } = useCart();
  const [showToast, setShowToast] = useState(false);

  const handleRemove = (itemId, itemTitle) => {
    setShowToast(true);
    removeFromCart(itemId);
  };

  if (!isLoaded) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-pulse text-xl text-black/60">
          Loading cart...
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="h-screen flex flex-col items-center justify-center">
        <ShoppingCart size={80} className="text-black/30 mb-4" />
        <h1 className="text-4xl font-bold mb-4 text-black/90">
          Your Cart is Empty
        </h1>
        <p className="text-black/60 mb-8">
          Start shopping to add items to your cart!
        </p>
        <Link
          href="/product"
          className="bg-[#3283EC] hover:bg-[#1a7dff] text-white px-8 py-3 rounded-lg font-semibold transition-colors"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  const subtotal = getSubtotal();
  const tax = getTax();
  const total = getTotal();

  return (
    <div className="container my-12">
      <Toast
        message={`${cart?.title} added to cart!`}
        show={showToast}
        onClose={() => setShowToast(false)}
      />
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-bold text-3xl">Shopping Cart</h1>
        <p className="text-black/60">
          {cart.length} {cart.length === 1 ? "item" : "items"}
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#e5e7eb] rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex gap-4">
                <Link href={`/product/${item.id}`}>
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    width={120}
                    height={120}
                    className="object-cover rounded cursor-pointer hover:opacity-80 transition-opacity"
                  />
                </Link>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <Link href={`/product/${item.id}`}>
                      <h2 className="font-bold text-lg mb-2 hover:text-[#3283EC] transition-colors cursor-pointer">
                        {item.title}
                      </h2>
                    </Link>
                    <p className="text-[#3283EC] font-semibold text-xl">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="w-8 h-8 flex items-center justify-center border border-[#e5e7eb] rounded-md hover:bg-[#f5f5f5] transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="font-semibold text-lg min-w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="w-8 h-8 flex items-center justify-center border border-[#e5e7eb] rounded-md hover:bg-[#f5f5f5] transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    <button
                      onClick={() => handleRemove(item.id, item.title)}
                      className="flex items-center gap-2 text-[#ff4343] hover:text-[#e40000] font-medium transition-colors cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 size={18} />
                      Remove
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-bold text-xl text-black/90">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                  <p className="text-xs text-black/50 mt-1">
                    {item.quantity} x ${item.price.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white border border-[#e5e7eb] rounded-lg p-6 shadow-sm sticky top-4">
            <h2 className="font-bold text-xl mb-4">Order Summary</h2>

            <div className="space-y-3 mb-4 pb-4 border-b border-[#e5e7eb]">
              <div className="flex justify-between text-black/80">
                <span>Subtotal:</span>
                <span className="font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-black/80">
                <span>Tax (10%):</span>
                <span className="font-semibold">${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-between font-bold text-xl mb-6">
              <span>Total:</span>
              <span className="text-[#3283EC]">${total.toFixed(2)}</span>
            </div>

            <button
              className="w-full bg-[#3283EC] hover:bg-[#1a7dff] text-white font-bold py-3 px-4 rounded-lg mb-3 transition-colors"
              disabled={cart.length === 0}
            >
              Proceed to Checkout
            </button>

            <Link
              href="/product"
              className="block text-center text-[#3283EC] hover:underline font-medium"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
