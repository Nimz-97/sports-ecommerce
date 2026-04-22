import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchProductById } from '../services/productService';
import { addToCart } from '../services/cartService';
import { useAuth } from '../context/AuthContext';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (error) {
        setMessage('Unable to load product details.');
      }
    };

    loadProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      await addToCart({ productId: id, quantity: Number(quantity) });
      setMessage('Added to cart successfully.');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to add to cart.');
    }
  };

  if (!product) return <p>Loading product details...</p>;

  return (
    <div className="row g-4">
      <div className="col-md-6">
        <img src={product.image} alt={product.name} className="img-fluid rounded shadow-sm" />
      </div>
      <div className="col-md-6">
        <h2>{product.name}</h2>
        <p className="text-muted text-capitalize">Category: {product.category}</p>
        <p>{product.description}</p>
        <h4 className="mb-3">${product.price.toFixed(2)}</h4>
        <p>
          <strong>Stock:</strong> {product.stock}
        </p>

        <div className="d-flex gap-2 mb-3">
          <input
            type="number"
            min="1"
            max={product.stock}
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="form-control w-auto"
          />
          <button
            className="btn btn-primary"
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
          >
            Add to Cart
          </button>
        </div>

        {message && <div className="alert alert-info py-2">{message}</div>}
      </div>
    </div>
  );
};

export default ProductDetailsPage;
