"use client";
import Spinner from "@/components/reuseable/Spinner";
import Filter from "@/components/reuseable/Filter";
import { products } from "@/services/products";
import React, { useCallback, useEffect, useState, useMemo } from "react";
import Card from "./Card";
import { PackageX } from "lucide-react";


const Page = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    search: "",
    category: "",
  });

  const fetchProduct = useCallback(async () => {
    try {
      setLoading(true);
      const data = await products(50);
      setProduct(data.products);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  const handleFilterChange = (filterType, value) => {
    if (filterType === "clear") {
      setFilters({
        search: "",
        category: "",
      });
    } else {
      setFilters((prev) => ({
        ...prev,
        [filterType]: value,
      }));
    }
  };

  const filteredProducts = useMemo(() => {
    if (!product) return [];

    return product.filter((item) => {
      if (filters.search && !item.title.toLowerCase().includes(filters.search.toLowerCase())) {
        return false;
      }

      if (filters.category && item.category !== filters.category) {
        return false;
      }

      return true;
    });
  }, [product, filters]);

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
          <h2 className="text-2xl font-bold text-black/90 mb-2">Error Loading Products</h2>
          <p className="text-black/60">{error}</p>
          <button
            onClick={fetchProduct}
            className="mt-4 bg-[#3283EC] hover:bg-[#1a7dff] text-white font-semibold py-2 px-6 rounded-lg"
          >
            Try Again
          </button>
        </div>
      </div>
    );

  if (!product)
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <PackageX size={64} className="mx-auto text-black/40 mb-4" />
          <h2 className="text-2xl font-bold text-black/90">No Products Available</h2>
        </div>
      </div>
    );

  return (
    <div className="h-full container my-12">
      <h1 className="font-bold text-4xl text-center mb-8">Products</h1>

      <Filter onFilterChange={handleFilterChange} activeFilters={filters} />

      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20">
          <PackageX size={80} className="text-black/30 mb-4" />
          <h2 className="text-2xl font-bold text-black/90 mb-2">No results found</h2>
          <p className="text-black/60 mb-6">Try adjusting your filters to find what you&apos;re looking for</p>
          <button
            onClick={() => handleFilterChange("clear", null)}
            className="bg-[#3283EC] hover:bg-[#1a7dff] text-white font-semibold py-2 px-6 rounded-lg"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          <p className="text-black/60 mb-4">
            Showing {filteredProducts.length} of {product.length} products
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 py-6">
            {filteredProducts.map((item) => (
              <Card key={item.id} item={item} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Page;
