import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RemoveOrder } from "../redux/orderSlice";
import { MdDelete } from "react-icons/md";
import { IoArrowBack } from "react-icons/io5";

const OrderHistory = ({ onBack }) => {
  const orders = useSelector((state) => state.orders);
  const dispatch = useDispatch();

  const handleDeleteOrder = (orderId) => {
    dispatch(RemoveOrder(orderId));
  };

  return (
    <div className="w-full min-h-screen bg-slate-200 p-4 md:p-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-all"
        >
          <IoArrowBack /> Back
        </button>
        <h1 className="text-3xl font-bold text-gray-700">Order History</h1>
      </div>

      {/* Orders Container */}
      <div className="max-w-6xl mx-auto">
        {orders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <p className="text-2xl text-gray-500 font-semibold">
              No orders placed yet
            </p>
            <p className="text-gray-400 mt-2">
              Start ordering delicious food today!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, index) => (
              <div
                key={order.id}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                {/* Order Header */}
                <div className="flex justify-between items-start mb-4 pb-4 border-b">
                  <div>
                    <h2 className="text-xl font-bold text-orange-500">
                      Order #{orders.length - index}
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                      {new Date(order.date).toLocaleString()}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDeleteOrder(order.id)}
                    className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition-all"
                    title="Delete order"
                  >
                    <MdDelete size={24} />
                  </button>
                </div>

                {/* Delivery Info */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h3 className="font-semibold text-gray-700 mb-2">
                      Delivery Address
                    </h3>
                    <p className="text-gray-600">
                      {order.deliveryInfo.firstName}{" "}
                      {order.deliveryInfo.lastName}
                    </p>
                    <p className="text-gray-600">
                      {order.deliveryInfo.street}, {order.deliveryInfo.city}
                    </p>
                    <p className="text-gray-600">
                      {order.deliveryInfo.state}, {order.deliveryInfo.zip}
                    </p>
                    <p className="text-gray-600">{order.deliveryInfo.country}</p>
                    <p className="text-gray-600 mt-2">
                      📞 {order.deliveryInfo.phone}
                    </p>
                    <p className="text-gray-600">✉️ {order.deliveryInfo.email}</p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-700 mb-2">
                      Order Summary
                    </h3>
                    <div className="bg-gray-50 rounded-lg p-3 space-y-2">
                      <p className="flex justify-between">
                        <span>Subtotal:</span>
                        <span className="font-semibold">₹{order.subtotal}</span>
                      </p>
                      <p className="flex justify-between">
                        <span>Delivery Fee:</span>
                        <span className="font-semibold">₹{order.deliveryFee}</span>
                      </p>
                      <p className="flex justify-between">
                        <span>Taxes:</span>
                        <span className="font-semibold">₹{order.taxes}</span>
                      </p>
                      <div className="border-t pt-2 mt-2">
                        <p className="flex justify-between text-lg">
                          <span className="font-bold">Total:</span>
                          <span className="font-bold text-orange-500">
                            ₹{order.total}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Items List */}
                <div>
                  <h3 className="font-semibold text-gray-700 mb-3">Items</h3>
                  <div className="space-y-2">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex justify-between items-center bg-gray-50 p-3 rounded-lg"
                      >
                        <div>
                          <p className="font-medium text-gray-800">
                            {item.name}
                          </p>
                          <p className="text-sm text-gray-500">
                            Qty: {item.qty} × ₹{item.price}
                          </p>
                        </div>
                        <p className="font-semibold text-gray-700">
                          ₹{item.qty * item.price}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;
