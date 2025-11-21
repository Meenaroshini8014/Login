import React, { useContext, useState } from "react";
import { StoreContext } from "../../Context/StoreContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { food_list, cartItems, removeFromCart, getTotalCartAmount } =
    useContext(StoreContext); 
    const navigate=useNavigate();

  const deliveryFee = 40;

  // 🧾 Calculate totals
  const subtotal = getTotalCartAmount();
  const grandTotal = subtotal + (subtotal > 0 ? deliveryFee : 0);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">Your Cart</h2>

      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b bg-gray-100">
            <th className="p-3">Item</th>
            <th className="p-3">Title</th>
            <th className="p-3">Price</th>
            <th className="p-3">Quantity</th>
            <th className="p-3">Total</th>
            <th className="p-3">Remove</th>
          </tr>
        </thead>
        <tbody>
          {food_list.map((item) => {
            if (cartItems[item.id]) {
              return (
                <tr key={item.id} className="border-b">
                  <td className="p-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-md object-cover"
                    />
                  </td>
                  <td className="p-3">{item.name}</td>
                  <td className="p-3">₹{item.price}</td>
                  <td className="p-3">{cartItems[item.id]}</td>
                  <td className="p-3">
                    ₹{item.price * cartItems[item.id]}
                  </td>
                  <td className="p-3">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded-md"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              );
            }
            return null;
          })}
        </tbody>
      </table>

      {/* 🧾 Totals Section */}
      <div className="max-w-md ml-auto mt-10 border rounded-lg p-5 bg-gray-50 shadow-sm">
        <h3 className="text-lg font-semibold mb-4 text-gray-700">Cart Summary</h3>
        <div className="flex justify-between text-gray-600 mb-2">
          <span>Subtotal:</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-gray-600 mb-2">
          <span>Delivery Fee:</span>
          <span>{subtotal > 0 ? `₹${deliveryFee}` : "₹0"}</span>
        </div>
        <div className="flex justify-between font-bold text-lg border-t pt-2">
          <span>Grand Total:</span>
          <span>₹{grandTotal.toFixed(2)}</span>
        </div>

        {/* 🛒 Checkout Button */}
        <button
          disabled={subtotal === 0}
          onClick={() =>navigate ('/place-order') }
          className={`w-full mt-5 py-2 rounded-md font-semibold transition-all ${
            subtotal === 0
              ? "bg-gray-400 cursor-not-allowed text-white"
              : "bg-green-500 hover:bg-green-600 text-white"
          }`}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;




