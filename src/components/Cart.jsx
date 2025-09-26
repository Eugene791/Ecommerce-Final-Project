import { useState } from "react";

export default function Cart({ cart, onBuy, onRemove }) {
  const [modal, setModal] = useState({
    visible: false,
    action: null, // 'buy' or 'remove'
    itemIndex: null,
  });

  // Calculate total price
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  // Show confirmation modal for buy or remove
  const confirmAction = (action, index = null) => {
    setModal({ visible: true, action, itemIndex: index });
  };

  // Handle confirmed actions
  const handleConfirm = () => {
    if (modal.action === "buy") {
      if (onBuy) onBuy();
      setModal({ visible: false, action: null, itemIndex: null });
      alert("✅ Purchase Complete!"); // Simple alert for success
    } else if (modal.action === "remove") {
      if (onRemove && modal.itemIndex !== null) onRemove(modal.itemIndex);
      setModal({ visible: false, action: null, itemIndex: null });
    }
  };

  // Cancel modal
  const handleCancel = () => {
    setModal({ visible: false, action: null, itemIndex: null });
  };

  return (
    <div className="p-4 border rounded-lg shadow relative max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-2">🛒 Cart</h2>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          <ul>
            {cart.map((item, i) => (
              <li key={i} className="flex justify-between items-center text-sm mb-1">
                <span>
                  {item.title} - ${item.price.toFixed(2)}
                </span>
                <button
                  onClick={() => confirmAction("remove", i)}
                  className="ml-2 px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-xs"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          {/* Total Price */}
          <p className="mt-4 font-semibold">
            Total: <span className="text-green-600">${total.toFixed(2)}</span>
          </p>

          {/* Buy Button */}
          <button
            onClick={() => confirmAction("buy")}
            className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Buy
          </button>
        </>
      )}

      {/* Confirmation Modal */}
      {modal.visible && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg max-w-xs text-center">
            {modal.action === "buy" && (
              <>
                <h3 className="text-lg font-semibold mb-4">Confirm Purchase</h3>
                <p className="mb-4">Are you sure you want to buy all items in the cart?</p>
              </>
            )}
            {modal.action === "remove" && (
              <>
                <h3 className="text-lg font-semibold mb-4">Confirm Remove</h3>
                <p className="mb-4">
                  Are you sure you want to remove{" "}
                  <strong>{cart[modal.itemIndex]?.title}</strong> from the cart?
                </p>
              </>
            )}
            <div className="flex justify-center gap-4">
              <button
                onClick={handleConfirm}
                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
              >
                Yes
              </button>
              <button
                onClick={handleCancel}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

}
