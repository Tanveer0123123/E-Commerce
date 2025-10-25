import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../contexts/AppContext";
import ProductCard from './ProductCard';

const ProductList = () => {
  const { getProducts } = useContext(AppContext);
  const [ products, setProducts ] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const res = await getProducts();
      console.log(res)
      setProducts(res.data.products)
      console.log("Products =>", res.data.products);
    };
    fetchData();
  }, [getProducts]);

  return (
    <div className="p-6 px-20 cursor-pointer">
      <h2 className="text-xl font-semibold mb-4">All Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products && products.length > 0 ? (
          products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))
        ) : (
          <p className="text-gray-500">No products found</p>
        )}
      </div>
    </div>
  );

};

export default ProductList;
