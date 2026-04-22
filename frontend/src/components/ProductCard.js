import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="card h-100 product-card border-0">
        <img
          src={product.image}
          className="card-img-top product-image"
          alt={product.name}
        />
        <div className="card-body d-flex flex-column px-0 pt-3">
          <h5 className="card-title text-uppercase fs-6 mb-1">{product.name}</h5>
          <p className="text-muted text-uppercase small mb-2">{product.category}</p>
          <p className="card-text small flex-grow-1 text-muted">{product.description.slice(0, 90)}...</p>
          <div className="d-flex justify-content-between align-items-center mt-2">
            <span className="fw-bold fs-6">${product.price.toFixed(2)}</span>
            <Link to={`/products/${product._id}`} className="btn btn-sm btn-outline-dark rounded-0 text-uppercase px-3">
              View Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
