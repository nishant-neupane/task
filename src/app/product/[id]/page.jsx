"use client";
import Spinner from "@/components/reuseable/Spinner";
import Toast from "@/components/reuseable/Toast";
import { individualProduct } from "@/services/products";
import { useCart } from "@/context/CartContext";
import { ChevronLeft, Star, Package, Tag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";

const Page = () => {
  const params = useParams();
  const productId = params.id;
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [adding, setAdding] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const fetchProduct = useCallback(async () => {
    try {
      setLoading(true);
      const data = await individualProduct(productId);
      setProduct(data);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  const handleAddToCart = () => {
    try {
      setAdding(true);
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
      });
      setShowToast(true);
    } catch (error) {
      console.error("Failed to add to cart:", error);
      alert("Failed to add to cart. Please try again.");
    } finally {
      setAdding(false);
    }
  };

  if (loading)
    return (
      <div className="h-screen flex items-center justify-center">
        <Spinner />
      </div>
    );

  if (error)
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠</div>
          <h2 className="text-2xl font-bold text-black/90 mb-2">Error Loading Product</h2>
          <p className="text-black/60">{error}</p>
          <Link
            href="/product"
            className="mt-4 inline-block bg-[#3283EC] hover:bg-[#1a7dff] text-white font-semibold py-2 px-6 rounded-lg"
          >
            Back to Products
          </Link>
        </div>
      </div>
    );

  if (!product)
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-black/90">Product Not Found</h2>
        </div>
      </div>
    );

  return (
    <>
      <Toast
        message={`${product?.title} added to cart!`}
        show={showToast}
        onClose={() => setShowToast(false)}
      />
      <div className="container my-12">
      <Link
        href="/product"
        className="inline-flex items-center text-sm text-[#3283EC] hover:underline mb-6"
      >
        <ChevronLeft size={20} /> Back to products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white border border-[#e5e7eb] rounded-2xl p-8 shadow-sm mb-8">
        <div className="space-y-4">
          <div className="bg-[#f5f5f5] rounded-xl overflow-hidden flex items-center justify-center p-8">
            <Image
              src={product.images?.[selectedImage] || product.thumbnail}
              alt={product.title}
              height={400}
              width={400}
              className="object-contain"
            />
          </div>
          {product.images && product.images.length > 1 && (
            <div className="grid grid-cols-5 gap-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`border-2 rounded-lg overflow-hidden ${
                    selectedImage === idx ? "border-[#3283EC]" : "border-[#e5e7eb]"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.title} - ${idx + 1}`}
                    height={80}
                    width={80}
                    className="object-cover w-full h-full"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              {product.brand && (
                <span className="px-3 py-1 bg-[#f0f0f0] text-black/70 text-xs font-semibold rounded-full uppercase">
                  {product.brand}
                </span>
              )}
              {product.category && (
                <span className="px-3 py-1 bg-[#e5f1ff] text-[#3283EC] text-xs font-semibold rounded-full">
                  {product.category}
                </span>
              )}
            </div>
            <h1 className="text-4xl font-bold text-black mt-2">
              {product.title}
            </h1>
            <p className="text-black/70 mt-4 leading-relaxed text-lg">
              {product.description}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <p className="text-5xl font-bold text-[#3283EC]">
              ${product.price}
            </p>
            {product.discountPercentage && (
              <span className="px-4 py-2 bg-[#e5f1ff] text-[#1a7dff] text-base font-bold rounded-full">
                -{product.discountPercentage}% OFF
              </span>
            )}
          </div>

          <div className="grid grid-cols-3 gap-4 py-4 border-y border-[#e5e7eb]">
            {product.rating && (
              <div className="flex items-center gap-2">
                <Star className="text-yellow-500 fill-yellow-500" size={20} />
                <div>
                  <p className="font-bold text-black">{product.rating}</p>
                  <p className="text-xs text-black/60">Rating</p>
                </div>
              </div>
            )}
            {product.stock !== undefined && (
              <div className="flex items-center gap-2">
                <Package className="text-[#3283EC]" size={20} />
                <div>
                  <p className="font-bold text-black">{product.stock}</p>
                  <p className="text-xs text-black/60">In Stock</p>
                </div>
              </div>
            )}
            {product.warrantyInformation && (
              <div className="flex items-center gap-2">
                <Tag className="text-green-600" size={20} />
                <div>
                  <p className="text-xs text-black/80 font-medium">
                    {product.warrantyInformation}
                  </p>
                </div>
              </div>
            )}
          </div>

          {(product.shippingInformation || product.returnPolicy) && (
            <div className="space-y-2 text-sm">
              {product.shippingInformation && (
                <p className="text-black/70">
                  <span className="font-semibold">Shipping:</span> {product.shippingInformation}
                </p>
              )}
              {product.returnPolicy && (
                <p className="text-black/70">
                  <span className="font-semibold">Returns:</span> {product.returnPolicy}
                </p>
              )}
            </div>
          )}

          <div className="flex gap-4 mt-4">
            <button
              onClick={handleAddToCart}
              disabled={adding}
              className="flex-1 bg-[#3283EC] hover:bg-[#1a7dff] text-white font-semibold py-4 px-8 rounded-lg cursor-pointer transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
            >
              {adding ? "Adding to Cart..." : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>

      {product.reviews && product.reviews.length > 0 && (
        <div className="bg-white border border-[#e5e7eb] rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-black/90 mb-6">Customer Reviews</h2>
          <div className="space-y-6">
            {product.reviews.map((review, idx) => (
              <div key={idx} className="border-b border-[#e5e7eb] pb-6 last:border-0">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="font-semibold text-black">{review.reviewerName}</p>
                    <p className="text-xs text-black/50">{review.reviewerEmail}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={
                            i < review.rating
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-gray-300"
                          }
                        />
                      ))}
                    </div>
                    <span className="text-sm font-semibold text-black/80">{review.rating}/5</span>
                  </div>
                </div>
                <p className="text-black/70 leading-relaxed">{review.comment}</p>
                <p className="text-xs text-black/40 mt-2">
                  {new Date(review.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
      </div>
    </>
  );
};

export default Page;
