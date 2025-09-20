import React from "react";
import Navbar from "./Navbar";
import Filters from "./Filters";
import PromoBanner from "./PromoBanner";
import ProductGrid from './ProductGrid';

export default function UserDashboard() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Filters />
      <PromoBanner />
      <ProductGrid />
    </div>
  );
}
