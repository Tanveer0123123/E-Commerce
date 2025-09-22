
import React, { useContext } from "react";
import { ShoppingCart, Heart, Search, Bell } from "lucide-react";
import { Link } from "react-router-dom";
import profile from "../../assets/profile.png";
import { CartContext } from "../../contexts/CartContext";
import CartPage from "./CartPage";

export default function Navbar() {
  const { cart } = useContext(CartContext);
  return (
    <nav className="flex justify-between items-center px-20  py-4 shadow bg-white border-b border-gray-300">
      <ul className="hidden  md:flex gap-10 font-medium items-center justify-center ">
        <li><h1 className="text-2xl font-bold text-green-600">Shopz</h1></li>

        <li>
          <Link
            // to="/"
            className="relative group"
          >
            Home
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-600 transition-all group-hover:w-full"></span>
          </Link>
        </li>

        <li>
          <Link
            // to="/man"
            className="relative group"
          >
            Man
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-600 transition-all group-hover:w-full"></span>
          </Link>
        </li>

        <li>
          <Link
            // to="/woman"
            className="relative group"
          >
            Woman
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-600 transition-all group-hover:w-full"></span>
          </Link>
        </li>

        <li>
          <Link
            // to="/kids"
            className="relative group"
          >
            Kids
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-600 transition-all group-hover:w-full"></span>
          </Link>
        </li>
      </ul>

      <div className="flex gap-8 items-center  cursor-pointer">
        <Search />
        <Bell />
        <Heart />

        <Link
        onClick={<CartPage/>}
          to="/cart"
          className="relative">
          <ShoppingCart className="w-6 h-6 text-gray-700" />
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {cart.length}
            </span>
          )}
        </Link>

        <img className="w-10 rounded-full" src={profile} alt="profile" />
      </div>
    </nav>
  );
}
