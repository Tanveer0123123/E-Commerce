// import React, { useState } from "react";
// import { ShoppingCart, Heart, User } from "lucide-react";

// const productsData = [
//   { id: 1, name: "Wireless Headphones", price: 2499, rating: 4.5, image: "https://via.placeholder.com/250" },
//   { id: 2, name: "Smartwatch Pro", price: 4999, rating: 4.8, image: "https://via.placeholder.com/250" },
//   { id: 3, name: "Gaming Mouse", price: 1599, rating: 4.3, image: "https://via.placeholder.com/250" },
//   { id: 4, name: "Bluetooth Speaker", price: 2999, rating: 4.6, image: "https://via.placeholder.com/250" },
// ];

// export default function UserDashboard() {
//   const [selectedProduct, setSelectedProduct] = useState(productsData[0]);

//   return (
//     <div className="min-h-screen flex flex-col bg-slate-100">
//       {/* Top Navbar */}
//       <header className="bg-white shadow flex items-center justify-between px-6 py-3">
//         <h1 className="text-xl font-bold text-indigo-600">🛍️ MyShop</h1>
//         <div className="flex gap-4 items-center">
//           <ShoppingCart className="cursor-pointer" />
//           <Heart className="cursor-pointer" />
//           <User className="cursor-pointer" />
//         </div>
//       </header>

//       <div className="flex flex-1">
//         {/* Sidebar with Products */}
//         <aside className="w-64 bg-white shadow p-4 overflow-y-auto">
//           <h2 className="font-semibold text-lg mb-4">Products</h2>
//           <ul className="space-y-2">
//             {productsData.map((p) => (
//               <li
//                 key={p.id}
//                 onClick={() => setSelectedProduct(p)}
//                 className={`cursor-pointer p-2 rounded-lg ${
//                   selectedProduct.id === p.id
//                     ? "bg-indigo-100 text-indigo-700 font-medium"
//                     : "hover:bg-slate-100"
//                 }`}
//               >
//                 {p.name}
//               </li>
//             ))}
//           </ul>
//         </aside>

//         {/* Main Content - Product Details */}
//         <main className="flex-1 p-6">
//           {selectedProduct ? (
//             <div className="bg-white rounded-xl shadow-lg p-6 max-w-lg mx-auto">
//               <img
//                 src={selectedProduct.image}
//                 alt={selectedProduct.name}
//                 className="w-full h-60 object-cover rounded-lg mb-4"
//               />
//               <h2 className="text-2xl font-bold">{selectedProduct.name}</h2>
//               <p className="text-slate-500">⭐ {selectedProduct.rating}</p>
//               <p className="text-indigo-600 text-xl font-semibold mt-2">
//                 ₹{selectedProduct.price}
//               </p>
//               <div className="flex gap-4 mt-6">
//                 <button className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition">
//                   Add to Cart
//                 </button>
//                 <button className="flex-1 bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600 transition">
//                   Wishlist
//                 </button>
//               </div>
//             </div>
//           ) : (
//             <p className="text-slate-500">Select a product from the sidebar</p>
//           )}
//         </main>
//       </div>
//     </div>
//   );
// }
