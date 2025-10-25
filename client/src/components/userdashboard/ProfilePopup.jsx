import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ProfilePopup({ user, logout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) {
    return null;
  }

  return (
    <div className="absolute top-16 right-20 w-60 bg-white rounded-lg shadow-xl border border-gray-200 p-4 z-50">
      <div className="flex flex-col items-center pb-4 border-b border-gray-200">
        <img className="w-16 h-16 rounded-full mb-2" src={user.profileImage || '/src/assets/profile.png'} alt="profile" />
        <h3 className="text-lg font-semibold text-gray-800">{user.name}</h3>
        <p className="text-sm text-gray-500">{user.email}</p>
      </div>
      <div className="mt-4">
        <button
          onClick={handleLogout}
          className="w-full text-center font-bold px-4 py-2 text-sm text-gray-700 bg-red-100 hover:bg-red-500 hover:text-white rounded-md transition-colors"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}
