import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../services/productService';

const ProductListPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: '',
    search: '',
    minPrice: '',
    maxPrice: ''
  });

  const loadProducts = async () => {
    setLoading(true);
    try {
      const data = await fetchProducts(filters);
      setProducts(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleChange = (event) => {
    setFilters((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSearch = (event) => {
    event.preventDefault();
    loadProducts();
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-end flex-wrap gap-2 mb-3">
        <h2 className="mb-0 text-uppercase fw-bold">Sports Products</h2>
        <p className="text-muted small mb-0">Curated gear across football, basketball, and fitness.</p>
      </div>
      <form className="row g-2 mb-4 product-filter" onSubmit={handleSearch}>
        <div className="col-md-3">
          <input
            className="form-control rounded-0"
            placeholder="Search by name"
            name="search"
            value={filters.search}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-3">
          <select
            className="form-select rounded-0"
            name="category"
            value={filters.category}
            onChange={handleChange}
          >
            <option value="">All categories</option>
            <option value="football">Football</option>
            <option value="basketball">Basketball</option>
            <option value="fitness">Fitness</option>
          </select>
        </div>
        <div className="col-md-2">
          <input
            type="number"
            name="minPrice"
            className="form-control rounded-0"
            placeholder="Min"
            value={filters.minPrice}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-2">
          <input
            type="number"
            name="maxPrice"
            className="form-control rounded-0"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-2 d-grid">
          <button className="btn btn-dark rounded-0 text-uppercase" type="submit">
            Apply
          </button>
        </div>
      </form>

      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div className="row">
          {products.length ? (
            products.map((product) => <ProductCard key={product._id} product={product} />)
          ) : (
            <p>No products found.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default ProductListPage;
