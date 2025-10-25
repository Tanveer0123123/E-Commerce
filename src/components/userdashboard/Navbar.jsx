import React, { useContext, useState, useEffect, useRef } from "react";
import { ShoppingCart, Heart, Search, Bell } from "lucide-react";
import { Link } from "react-router-dom";
import profile from "../../assets/profile.png";
import { CartContext } from "../../contexts/CartContext";
import { AuthContext } from "../../contexts/AuthContext";
import CartPage from "./CartPage";
import ProfilePopup from "./ProfilePopup";
import SearchPopup from "./SearchPopup"; // Import SearchPopup

export default function Navbar() {
  const { cart } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);
  const [isProfilePopupOpen, setIsProfilePopupOpen] = useState(false);
  const [isSearchPopupOpen, setIsSearchPopupOpen] = useState(false);

  const profilePopupRef = useRef(null);
  const searchIconRef = useRef(null); 
  const searchPopupRef = useRef(null); 

  useEffect(() => {
    const handleClickOutside = (event) => {
      
      if (
        profilePopupRef.current &&
        !profilePopupRef.current.contains(event.target) &&
        !event.target.classList.contains('profile-img')
      ) {
        setIsProfilePopupOpen(false);
      }

      if (
        searchPopupRef.current &&
        !searchPopupRef.current.contains(event.target) &&
        searchIconRef.current && 
        !searchIconRef.current.contains(event.target)
      ) {
        setIsSearchPopupOpen(false);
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
          <div className="relative"> {/* Wrapper for search icon and popup */}
            <Search
              ref={searchIconRef} // Attach ref to the search icon
              className="search-icon" // Added class for click outside detection
              onClick={() => setIsSearchPopupOpen(!isSearchPopupOpen)}
            />
            {isSearchPopupOpen && ( // Conditionally render SearchPopup
              <div ref={searchPopupRef}> {/* Ref for search popup */}
                <SearchPopup onClose={() => setIsSearchPopupOpen(false)} />
              </div>
            )}
          </div>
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
            className="w-10 rounded-full cursor-pointer profile-img"
            src={profile}
            alt="profile"
            onClick={() => setIsProfilePopupOpen(!isProfilePopupOpen)}
          />
        </div>
      </nav>
      <div ref={profilePopupRef}> 
        {isProfilePopupOpen && user && <ProfilePopup user={user} logout={logout} />} 
      </div>
    </>
  );
}