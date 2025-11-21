import React, { useContext } from "react";
import { StoreContext } from "../../Context/StoreContext";

const FoodItem = ({ id, name, image, price, description }) => {
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);

  return (
    <div className="w-64 p-4 shadow-lg rounded-xl bg-white">
      <img src={image} alt={name} className="w-full h-40 object-cover rounded-lg" />
      <h3 className="text-lg font-semibold mt-3">{name}</h3>
      <p className="text-gray-500 text-sm">{description}</p>
      <p className="text-orange-600 font-bold mt-2">₹{price}</p>

      {/* If not added yet */}
      {!cartItems[id] ? (
        <button
          onClick={() => addToCart(id)}
          className="mt-3 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg"
        >
          Add to Cart
        </button>
      ) : (
        // When item already in cart
        <div className="mt-3 flex items-center gap-2">
          <button
            onClick={() => removeFromCart(id)}
            className="bg-gray-200 px-3 py-1 rounded-lg"
          >
            -
          </button>
          <span>{cartItems[id]}</span>
          <button
            onClick={() => addToCart(id)}
            className="bg-gray-200 px-3 py-1 rounded-lg"
          >
            +
          </button>
        </div>
      )}
    </div>
  );
};

export default FoodItem;
