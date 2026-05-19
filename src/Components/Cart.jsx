import React, { useState } from "react";

const items = [
  { id: 1, name: "Shoes", price: 50 },
  { id: 2, name: "Phone", price: 999 },
  { id: 3, name: "Laptop", price: 1499 },
];

const Cart = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    let found = false;

    cart.forEach((c) => {
      if (c.id === item.id) {
        found = true;
      }
    });

    if (found) return;

    setCart([...cart, item]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((c) => c.id !== id));
  };

  // ✅ FIXED TOTAL PRICE (using forEach)
  let totalPrice = 0;

  cart.forEach((c) => {
    totalPrice = totalPrice + c.price;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-4">Shopping Cart</h1>

      {/* Summary */}
      <div className="bg-white shadow-md rounded-lg p-4 w-full max-w-md mb-6 text-center">
        <h2 className="text-xl font-semibold">Cart Items: {cart.length}</h2>
        <h2 className="text-lg font-bold text-green-600">
          Total: ${totalPrice}
        </h2>
      </div>

      {/* Items List */}
      <h2 className="text-2xl font-semibold mb-2">All Items</h2>

      <div className="w-full max-w-md space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center bg-white p-3 rounded shadow"
          >
            <span>
              {item.name} - <b>${item.price}</b>
            </span>

            <button
              onClick={() => addToCart(item)}
              className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
            >
              Add
            </button>
          </div>
        ))}
      </div>

      {/* Cart */}
      <h2 className="text-2xl font-semibold mt-6 mb-2">Cart</h2>

      <div className="w-full max-w-md space-y-3">
        {cart.length === 0 ? (
          <p className="text-gray-500 text-center">Cart is empty</p>
        ) : (
          cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center bg-white p-3 rounded shadow"
            >
              <span>
                {item.name} - <b>${item.price}</b>
              </span>

              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Cart;
