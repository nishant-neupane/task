"use client";
import React, { useEffect, useState } from "react";
import { getCategories } from "@/services/products";
import { Search, X } from "lucide-react";

const Filter = ({ onFilterChange, activeFilters }) => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  const handleSearchChange = (e) => {
    onFilterChange("search", e.target.value);
  };

  const handleCategoryChange = (e) => {
    onFilterChange("category", e.target.value);
  };

  const clearFilters = () => {
    onFilterChange("clear", null);
  };

  const hasActiveFilters = activeFilters.search || activeFilters.category;

  return (
    <div className="bg-white border border-[#e5e7eb] rounded-xl p-6 shadow-sm mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-black/90">Filters</h2>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-[#3283EC] hover:text-[#1a7dff] font-medium flex items-center gap-1"
          >
            <X size={16} /> Clear all
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-black/70 mb-2">
            Search Products
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-black/40" size={20} />
            <input
              type="text"
              placeholder="Search by name..."
              value={activeFilters.search}
              onChange={handleSearchChange}
              className="w-full pl-10 pr-4 py-2 border border-[#c1c1c1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3283EC] focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-black/70 mb-2">
            Category
          </label>
          <select
            value={activeFilters.category}
            onChange={handleCategoryChange}
            className="w-full px-4 py-2 border border-[#c1c1c1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3283EC] focus:border-transparent"
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default Filter;
