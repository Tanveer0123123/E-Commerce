// src/components/ProductCard.jsx
import React, { useContext } from "react";
import { Heart } from "lucide-react";
import { CartContext } from "../../contexts/CartContext";

export default function ProductCard({ product }) {

  const {addToCart} = useContext(CartContext);
  return (
    <div className="relative  group border border-gray-200 rounded-xl bg-white overflow-hidden shadow-sm hover:shadow-lg hover:border-green-500 transition p-4">
      <button
        className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-pink-100 transition"
        aria-label="wishlist"
      >
        <Heart className="w-4 h-4 text-gray-600" />
      </button>

      {/* Product Image */}
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        className=" object-fill w-full h-65  rounded-lg mb-4"
      />

      {/* Name */}
      <h3 className="font-medium text-gray-800 text-sm mb-1 truncate">
        {product.name}
      </h3>

      {/* Rating */}
      <p className="text-yellow-500 text-xs">
        ⭐ {product.rating} ({product.reviews || 0})
      </p>

      {/* Price */}
      <div className="flex items-center gap-2 mt-1">
        <span className="text-green-600 font-semibold text-sm">
          ₹{product.price}
        </span>
        {product.oldPrice && (
          <span className="text-gray-400 line-through text-xs">
            ₹{product.oldPrice}
          </span>
        )}
      </div>

      {/* Add to cart (hover) */}
      <button
        onClick={()=> addToCart(product)}
        className="hidden cursor-pointer group-hover:flex items-center justify-center gap-2 w-full mt-3 py-2 rounded-lg bg-green-600 text-white text-sm font-medium transition"
      >
        🛒 Add to Cart
      </button>
    </div>
  );
}
