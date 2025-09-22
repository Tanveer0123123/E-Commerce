import { useContext } from "react";
import { CartContext } from "../../contexts/CartContext";


export default function CartPage() {
  const { cart, removeFromCart, increaseQty, decreaseQty } = useContext(CartContext);

  const validCart = cart.filter(item => item.product);

  const total = validCart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="p-6 px-20">
      <h2 className="text-2xl font-bold mb-6">Your Cart</h2>

      {validCart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty</p>
      ) : (
        <div className="space-y-4">
          {validCart.map((item) => (
            <div
              key={item.product._id}
              className="flex items-center justify-between border-b pb-4"
            >
              <div className="flex items-center gap-4">
                <img src={item.product.image} alt={item.product.name} className="w-16 h-16 rounded" />
                <div>
                  <h3 className="font-semibold">{item.product.name}</h3>
                  <p className="text-green-600">₹{item.product.price}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 ">
                <button
                  onClick={() => decreaseQty(item.product._id)}
                  className="px-2 py-1 bg-gray-200 rounded cursor-pointer"
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => increaseQty(item.product._id)}
                  className="px-2 py-1 bg-gray-200 rounded cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => removeFromCart(item.product._id)}
                className="text-red-500 text-sm cursor-pointer"
              >
                Remove
              </button>
            </div>
          ))}

          <div className="flex justify-end mt-6">
            <h3 className="text-xl font-bold cursor-pointer">Total: ₹{total.toFixed(2)}</h3>
          </div>
        </div>
      )}
    </div>
  );
}
