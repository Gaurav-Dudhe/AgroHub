import React from "react";

const SItem = ({ product }) => {
  // Handle both flat and nested product data
  const prod = product?.product || product || {};

  const {
    productId,
    productName,
    description,
    price,
    quantity,
    image,
  } = prod;

  // Backend image URL or placeholder
  const imageUrl = image
    ? `http://localhost:8080/images/${image}`
    : "https://via.placeholder.com/150";

  return (
    <div
      className="border border-gray-300 rounded-lg p-4 shadow hover:shadow-lg transition w-64 bg-white"
    >
      {/* Product Image */}
      <img
        src={imageUrl}
        alt={productName || "Product"}
        className="w-full h-40 object-cover rounded-md"
      />

      {/* Product Info */}
      <h3 className="text-lg font-semibold mt-2">{productName}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
      <p className="text-green-600 font-bold mt-1">₹{price}</p>
      <p className="text-gray-500 text-sm">Stock: {quantity}</p>

      {/* Add to Cart Button */}
      <button
        className="mt-3 bg-green-500 hover:bg-green-600 text-white py-1 px-4 rounded transition"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default SItem;
