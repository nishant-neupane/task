"use client";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import Toast from "@/components/reuseable/Toast";

const Card = ({ item }) => {
  const { addToCart } = useCart();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      setAdding(true);
      addToCart({
        id: item.id,
        title: item.title,
        price: item.price,
        thumbnail: item.images[0],
      });
      setAdded(true);
      setShowToast(true);

      setTimeout(() => setAdded(false), 2000);
    } catch (error) {
      console.error("Failed to add to cart:", error);
      alert("Failed to add to cart. Please try again.");
    } finally {
      setAdding(false);
    }
  };

  return (
    <div
      key={item.id}
      className="group bg-white border border-[#c1c1c1] rounded-xl overflow-hidden "
    >
      <Toast
        message={`${item?.title} added to cart!`}
        show={showToast}
        onClose={() => setShowToast(false)}
      />
      <Link href={`/product/${item.id}`}>
        <div className="relative bg-[#eeeeee] h-64 flex items-center justify-center overflow-hidden cursor-pointer">
          <Image
            src={item.images[0]}
            height={250}
            width={250}
            alt={item.title}
            className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
        </div>
      </Link>

      <div className="p-5">
        <h2 className="font-bold text-lg text-black/90 mb-2  group-hover:text-[#3283EC] transition-colors duration-300">
          {item.title}
        </h2>

        <p className="text-black/70 text-sm mb-4 line-clamp-2">
          {item.description}
        </p>

        <div className="flex justify-between items-center py-2">
          <p className="font-semibold text-black/80">{item.rating} rating</p>
          <p className="font-semibold text-black/80">Brand :{item.brand}</p>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-2xl font-bold text-[#3283EC]">${item.price}</p>
          <button
            onClick={handleAddToCart}
            disabled={adding}
            className={`${
              added ? "bg-[#1af05a]" : "bg-[#3283EC] hover:bg-[#1a7dff]"
            } text-white font-semibold py-2 px-4 rounded-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-colors`}
          >
            {adding ? "Adding..." : added ? "Added!" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
