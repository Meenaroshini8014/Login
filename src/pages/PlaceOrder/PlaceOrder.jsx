import React from "react";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { StoreContext } from "../../Context/StoreContext";

const PlaceOrder = () => {
  const navigate = useNavigate();

  // Get cart total from context
  const { getTotalCartAmount } = useContext(StoreContext);

  const deliveryFee = 40;
  const subtotal = getTotalCartAmount();
  const grandTotal = subtotal + (subtotal > 0 ? deliveryFee : 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (subtotal === 0) return;
    navigate("/payment"); // Navigate to payment page instead of place-order again
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-4xl mx-auto my-10 grid md:grid-cols-2 gap-10 px-5"
    >
      {/* Left Section - Delivery Info */}
      <div>
        <p className="text-xl font-semibold mb-4 text-gray-700">
          Delivery Information
        </p>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="First name"
            className="border p-2 rounded-md w-full"
            required
          />
          <input
            type="text"
            placeholder="Last name"
            className="border p-2 rounded-md w-full"
            required
          />
        </div>

        <input
          type="email"
          placeholder="Email address"
          className="border p-2 rounded-md w-full mb-4"
          required
        />
        <input
          type="text"
          placeholder="Street"
          className="border p-2 rounded-md w-full mb-4"
          required
        />

        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="City"
            className="border p-2 rounded-md w-full"
            required
          />
          <input
            type="text"
            placeholder="State"
            className="border p-2 rounded-md w-full"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="Zip code"
            className="border p-2 rounded-md w-full"
            required
          />
          <input
            type="text"
            placeholder="Country"
            className="border p-2 rounded-md w-full"
            required
          />
        </div>

        <input
          type="text"
          placeholder="Phone"
          className="border p-2 rounded-md w-full mb-4"
          required
        />
      </div>

      {/* Right Section - Cart Summary */}
      <div className="max-w-md ml-auto border rounded-lg p-5 bg-gray-50 shadow-sm h-fit">
        <h3 className="text-lg font-semibold mb-4 text-gray-700">
          Cart Summary
        </h3>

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

        <button
          type="submit"
          disabled={subtotal === 0}
          className={`w-full mt-5 py-2 rounded-md font-semibold transition-all ${
            subtotal === 0
              ? "bg-gray-400 cursor-not-allowed text-white"
              : "bg-green-500 hover:bg-green-600 text-white"
          }`}
        >
          Proceed to Payment
        </button>
      </div>
    </form>
  );
};

export default PlaceOrder;
