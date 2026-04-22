import { useEffect, useState } from 'react';
import {
  createProduct,
  deleteProduct,
  fetchProducts,
  updateProduct
} from '../services/productService';
import { acceptOrder, fetchAllOrders, updateOrderStatus } from '../services/orderService';

const emptyForm = {
  name: '',
  category: 'football',
  description: '',
  image: '',
  price: '',
  stock: ''
};

const orderStatuses = ['pending', 'processing', 'shipped', 'delivered'];

const AdminDashboardPage = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [productForm, setProductForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  const loadData = async () => {
    try {
      const [productsData, ordersData] = await Promise.all([
        fetchProducts(),
        fetchAllOrders()
      ]);
      setProducts(productsData);
      setOrders(ordersData);
    } catch (error) {
      setMessage('Failed to load admin data.');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (event) => {
    setProductForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const startEdit = (product) => {
    setEditingId(product._id);
    setProductForm({
      name: product.name,
      category: product.category,
      description: product.description,
      image: product.image,
      price: product.price,
      stock: product.stock
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setProductForm(emptyForm);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');

    try {
      const payload = {
        ...productForm,
        price: Number(productForm.price),
        stock: Number(productForm.stock)
      };

      if (editingId) {
        await updateProduct(editingId, payload);
        setMessage('Product updated successfully.');
      } else {
        await createProduct(payload);
        setMessage('Product created successfully.');
      }

      resetForm();
      await loadData();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to save product.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;

    try {
      await deleteProduct(id);
      setMessage('Product deleted.');
      await loadData();
    } catch (error) {
      setMessage('Failed to delete product.');
    }
  };

  const handleAcceptOrder = async (orderId) => {
    try {
      await acceptOrder(orderId);
      setMessage('Order accepted and moved to processing.');
      await loadData();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to accept order.');
    }
  };

  const handleUpdateOrderStatus = async (orderId, status) => {
    try {
      await updateOrderStatus(orderId, status);
      setMessage(`Order updated to ${status}.`);
      await loadData();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to update order status.');
    }
  };

  const renderOrderActionButtons = (order) => {
    if (order.status === 'pending') {
      return (
        <button
          className="btn btn-sm btn-dark rounded-0 text-uppercase"
          onClick={() => handleAcceptOrder(order._id)}
        >
          Accept
        </button>
      );
    }

    if (order.status === 'processing') {
      return (
        <button
          className="btn btn-sm btn-outline-dark rounded-0 text-uppercase"
          onClick={() => handleUpdateOrderStatus(order._id, 'shipped')}
        >
          Ship
        </button>
      );
    }

    if (order.status === 'shipped') {
      return (
        <button
          className="btn btn-sm btn-outline-dark rounded-0 text-uppercase"
          onClick={() => handleUpdateOrderStatus(order._id, 'delivered')}
        >
          Deliver
        </button>
      );
    }

    return <span className="text-muted small">Completed</span>;
  };

  return (
    <div>
      <h2 className="mb-3">Admin Dashboard</h2>
      {message && <div className="alert alert-info">{message}</div>}

      <div className="card shadow-sm p-3 mb-4">
        <h5>{editingId ? 'Edit Product' : 'Add Product'}</h5>
        <form className="row g-2" onSubmit={handleSubmit}>
          <div className="col-md-6">
            <input
              className="form-control"
              placeholder="Name"
              name="name"
              value={productForm.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6">
            <select
              className="form-select"
              name="category"
              value={productForm.category}
              onChange={handleChange}
            >
              <option value="football">Football</option>
              <option value="basketball">Basketball</option>
              <option value="fitness">Fitness</option>
            </select>
          </div>
          <div className="col-12">
            <textarea
              className="form-control"
              placeholder="Description"
              name="description"
              value={productForm.description}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-4">
            <input
              className="form-control"
              placeholder="Image URL"
              name="image"
              value={productForm.image}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-4">
            <input
              type="number"
              className="form-control"
              placeholder="Price"
              name="price"
              value={productForm.price}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-4">
            <input
              type="number"
              className="form-control"
              placeholder="Stock"
              name="stock"
              value={productForm.stock}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-12 d-flex gap-2">
            <button className="btn btn-primary" type="submit">
              {editingId ? 'Update Product' : 'Create Product'}
            </button>
            {editingId && (
              <button className="btn btn-outline-secondary" type="button" onClick={resetForm}>
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      <h5>Products</h5>
      <div className="table-responsive mb-4">
        <table className="table table-sm align-middle">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id}>
                <td>{product.name}</td>
                <td className="text-capitalize">{product.category}</td>
                <td>${product.price.toFixed(2)}</td>
                <td>{product.stock}</td>
                <td className="d-flex gap-2">
                  <button className="btn btn-sm btn-outline-primary" onClick={() => startEdit(product)}>
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(product._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h5>All Orders</h5>
      <div className="table-responsive">
        <table className="table table-sm align-middle">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>User</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th>Quick Action</th>
              <th>Set Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td>{order._id.slice(-6)}</td>
                <td>{order.user?.name || 'Unknown'}</td>
                <td>
                  <div className="order-items-cell">
                    {order.items.map((item) => (
                      <div key={`${order._id}-${item.product}`} className="order-item-line">
                        <span className="fw-semibold">{item.name}</span>
                        <span className="text-muted small">
                          {item.quantity} x ${item.price.toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </td>
                <td>${order.totalAmount.toFixed(2)}</td>
                <td className="text-capitalize">{order.status}</td>
                <td>
                  {renderOrderActionButtons(order)}
                </td>
                <td>
                  <select
                    className="form-select form-select-sm rounded-0"
                    value={order.status}
                    onChange={(event) => handleUpdateOrderStatus(order._id, event.target.value)}
                  >
                    {orderStatuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
