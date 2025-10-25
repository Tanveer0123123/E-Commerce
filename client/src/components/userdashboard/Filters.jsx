import React from "react";
import { ChevronDown } from "lucide-react";

export default function Filters() {
  return (
    <div className="px-20 bg-white py-8 ">
      {/* Category Title */}
      <div className="flex items-center mb-3">
        <h2 className="text-xl font-semibold text-gray-900">Women</h2>
        <span className="ml-2 text-gray-500 text-sm">(238)</span>
      </div>

      <div className="flex  items-center gap-1 px-1 py-3 bg-gray-100 shadow-sm rounded-lg text-sm font-medium text-gray-800">
        
        <select className="px-3 py-2 cursor-pointer">
          <option>Select</option>
          <option>Popular</option>
          <option>Newest</option>
          <option>Best Seller</option>
        </select>

        <select className="px-3 py-2 cursor-pointer">
          <option>Size</option>
          <option>Small</option>
          <option>Medium</option>
          <option>Large</option>
        </select>

        <select className="px-3 py-2 cursor-pointer">
          <option>Sale</option>
          <option>10% Off</option>
          <option>20% Off</option>
          <option>50% Off</option>
        </select>

        <select className="px-3 py-2 cursor-pointer">
          <option>Product Type</option>
          <option>T-Shirts</option>
          <option>Shirts</option>
          <option>Jeans</option>
          <option>Shoes</option>
        </select>

        {/* Right Filters */}
        <div className="ml-auto flex gap-6">
          <button className="hover:text-green-600 transition cursor-pointer">
            More Filter +
          </button>
          <select className="px-3 py-2 cursor-pointer">
            <option>Recommended</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Most Popular</option>
          </select>
        </div>
      </div>
    </div>
  );
}
