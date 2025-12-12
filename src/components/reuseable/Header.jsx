"use client";
import Link from "next/link";
import React from "react";
import { useCart } from "@/context/CartContext";

const Header = () => {
  const { getCartCount } = useCart();
  const cartCount = getCartCount();
  

  return (
    <div className="flex gap-6 justify-center mt-6 items-center p-6">
      <Link href="/" className="text-lg sm:text-2xl font-bold hover:text-[#3283EC] transition-colors">
        Home
      </Link>
      <Link href="/product" className="text-lg sm:text-2xl font-bold hover:text-[#3283EC] transition-colors">
        Products
      </Link>
      <Link href="/cart" className="relative text-lg sm:text-2xl font-bold hover:text-[#3283EC] transition-colors flex items-center gap-2">
        Cart
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
            {cartCount > 99 ? '99+' : cartCount}
          </span>
        )}
      </Link>
      <Link href="/user" className="text-lg sm:text-2xl font-bold hover:text-[#3283EC] transition-colors">
        User
      </Link>
    </div>
  );
};

export default Header;
