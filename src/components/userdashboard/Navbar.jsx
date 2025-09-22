import React, { useContext, useState, useEffect, useRef } from "react";
import { ShoppingCart, Heart, Search, Bell } from "lucide-react";
import { Link } from "react-router-dom";
import profile from "../../assets/profile.png";
import { CartContext } from "../../contexts/CartContext";
import { AuthContext } from "../../contexts/AuthContext";
import CartPage from "./CartPage";
import ProfilePopup from "./ProfilePopup";

export default function Navbar() {
  const { cart } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const popupRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        // A bit of a trick: check if the click was on the profile image itself
        // The profile image does not have a ref, so we check its class
        if (!event.target.classList.contains('profile-img')) {
          setIsPopupOpen(false);
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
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

          <img
            className="w-10 rounded-full cursor-pointer profile-img" // Added a class to identify the image
            src={profile}
            alt="profile"
            onClick={() => setIsPopupOpen(!isPopupOpen)}
          />
        </div>
      </nav>
      <div ref={popupRef}>
        {isPopupOpen && user && <ProfilePopup user={user} logout={logout} />}
      </div>
    </>
  );
}