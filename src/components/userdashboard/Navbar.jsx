
import React from "react";
import { ShoppingCart, Heart, Search, Bell } from "lucide-react";
import { Link } from "react-router-dom";
import profile from "../../assets/profile.png";

export default function Navbar() {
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

      <div className="flex gap-8 items-center">
        <Search />
        <Bell />
        <Heart />
        <ShoppingCart />
        <img className="w-10 rounded-full" src={profile} alt="profile" />
      </div>
    </nav>
  );
}
