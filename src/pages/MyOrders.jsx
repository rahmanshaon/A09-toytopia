import React from "react";
import useAuth from "../hooks/useAuth";
import { FaBoxOpen } from "react-icons/fa";
import useTitle from "../hooks/useTitle";

const mockOrders = [
  {
    orderId: "ORD-20251022-001",
    date: new Date("2025-10-22"),
    status: "Delivered",
    total: 79.99,
    items: [{ toyName: "Lego Starship", quantity: 1, price: 79.99 }],
  },
  {
    orderId: "ORD-20251015-002",
    date: new Date("2025-10-15"),
    status: "Shipped",
    total: 57.49,
    items: [
      { toyName: "Hot Wheels Track Set", quantity: 1, price: 34.99 },
      { toyName: "Barbie Scientist Doll", quantity: 1, price: 22.5 },
    ],
  },
  {
    orderId: "ORD-20250930-003",
    date: new Date("2025-09-30"),
    status: "Delivered",
    total: 25.0,
    items: [{ toyName: "Plush Teddy Bear", quantity: 1, price: 25.0 }],
  },
];

const MyOrders = () => {
  useTitle("My Order");
  const { user } = useAuth();

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-700 mb-4">
          Order History for {user?.displayName}
        </h2>
        <p className="text-lg text-gray-500 mt-2">
          Here is a list of your past purchases.
        </p>
      </div>

      {mockOrders.length > 0 ? (
        <div className="space-y-8 max-w-4xl mx-auto">
          {mockOrders.map((order) => (
            <div
              key={order.orderId}
              data-aos="fade-up"
              className="card bg-base-100 shadow-xl"
            >
              <div className="card-body">
                {/* Order Header */}
                <div className="flex justify-between items-center flex-wrap gap-4">
                  <div>
                    <h2 className="card-title">Order ID: {order.orderId}</h2>
                    <p className="text-sm text-gray-500">
                      Date: {order.date.toLocaleDateString()}
                    </p>
                  </div>
                  <div
                    className={`badge ${
                      order.status === "Delivered"
                        ? "badge-success"
                        : "badge-info"
                    } p-4 font-semibold`}
                  >
                    {order.status}
                  </div>
                </div>

                <div className="divider"></div>

                {/* Order Items Table */}
                <div className="overflow-x-auto">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Toy Name</th>
                        <th>Quantity</th>
                        <th>Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {order.items.map((item, index) => (
                        <tr key={index}>
                          <td>{item.toyName}</td>
                          <td>{item.quantity}</td>
                          <td>${item.price.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Order Total */}
                <h3 className="text-right text-xl font-bold mt-4">
                  Total: ${order.total.toFixed(2)}
                </h3>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center text-gray-500 flex flex-col items-center gap-4">
          <FaBoxOpen className="text-6xl" />
          <p className="text-xl">You haven't placed any orders yet.</p>
        </div>
      )}
    </div>
  );
};

export default MyOrders;
