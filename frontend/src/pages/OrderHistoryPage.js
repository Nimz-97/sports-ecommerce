import { useEffect, useState } from 'react';
import { fetchMyOrders } from '../services/orderService';

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const data = await fetchMyOrders();
        setOrders(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  if (loading) return <p>Loading your orders...</p>;

  return (
    <div>
      <h2 className="mb-3">Order History</h2>
      {!orders.length ? (
        <p>No orders yet.</p>
      ) : (
        <div className="accordion" id="ordersAccordion">
          {orders.map((order, index) => (
            <div className="accordion-item" key={order._id}>
              <h2 className="accordion-header">
                <button
                  className={`accordion-button ${index !== 0 ? 'collapsed' : ''}`}
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#order-${order._id}`}
                >
                  Order #{order._id.slice(-6)} - ${order.totalAmount.toFixed(2)} - {order.status}
                </button>
              </h2>
              <div
                id={`order-${order._id}`}
                className={`accordion-collapse collapse ${index === 0 ? 'show' : ''}`}
              >
                <div className="accordion-body">
                  <ul className="mb-0">
                    {order.items.map((item) => (
                      <li key={item.product}>
                        {item.name} x {item.quantity} (${item.price.toFixed(2)} each)
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistoryPage;
