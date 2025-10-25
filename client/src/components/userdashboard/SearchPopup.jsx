import React, { useState, useEffect, useRef } from 'react';
import { searchProductsApi } from '../../services/ProductService';
import ProductCard from './ProductCard'; 

export default function SearchPopup({ onClose }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const popupRef = useRef(null); 

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (searchTerm.length > 2) { 
        setLoading(true);
        setError(null);
        try {
          const results = await searchProductsApi(searchTerm);
          setSearchResults(results);
        } catch (err) {
          setError('Failed to fetch search results.');
          console.error('Search API error:', err);
        } finally {
          setLoading(false);
        }
      } else {
        setSearchResults([]);
      }
    }, 500); 

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  return (
    <div ref={popupRef} className="absolute top-[-20px] right-0  w-80 bg-white shadow-lg rounded-md p-4 z-50">
      <input
        type="text"
        placeholder="Search products..."
        className="w-full p-2 border border-gray-300 rounded-md mb-2 focus:outline-none focus:ring-1 focus:ring-green-500"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        autoFocus 
      />

      <div className="max-h-60 overflow-y-auto"> {/* Limit height and enable scrolling */}
        {loading && <p className="text-center text-gray-500">Searching...</p>}
        {error && <p className="text-center text-red-500 text-sm">{error}</p>}
        {!loading && !error && searchResults.length === 0 && searchTerm.length > 2 && (
          <p className="text-center text-gray-500 text-sm">No products found.</p>
        )}
        {!loading && !error && searchResults.length > 0 && (
          <div className="grid grid-cols-1 gap-2"> {/* Smaller gap for compact results */}
            {searchResults.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}