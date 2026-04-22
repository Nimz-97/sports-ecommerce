import { useEffect, useMemo, useState } from 'react';
import { fetchCart, removeFromCart } from '../services/cartService';
import { checkout } from '../services/orderService';

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const loadCart = async () => {
    setLoading(true);
    try {
      const data = await fetchCart();
      setCartItems(data);
    } catch (error) {
      setMessage('Could not load cart');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const total = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      ),
    [cartItems]
  );

  const handleRemove = async (productId) => {
    try {
      const updated = await removeFromCart(productId);
      setCartItems(updated);
    } catch (error) {
      setMessage('Failed to remove item');
    }
  };

  const handleCheckout = async () => {
    try {
      await checkout();
      setMessage('Order placed successfully.');
      setCartItems([]);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Checkout failed.');
    }
  };

  return (
    <div>
      <h2 className="mb-3">Your Cart</h2>
      {message && <div className="alert alert-info">{message}</div>}

      {loading ? (
        <p>Loading cart...</p>
      ) : !cartItems.length ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Subtotal</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.product._id}>
                    <td>{item.product.name}</td>
                    <td>${item.product.price.toFixed(2)}</td>
                    <td>{item.quantity}</td>
                    <td>${(item.product.price * item.quantity).toFixed(2)}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleRemove(item.product._id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="d-flex justify-content-between align-items-center">
            <h4 className="mb-0">Total: ${total.toFixed(2)}</h4>
            <button className="btn btn-success" onClick={handleCheckout}>
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
