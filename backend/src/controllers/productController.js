const { validationResult } = require('express-validator');
const Product = require('../models/Product');
const sampleProducts = require('../../seed/sampleProducts');

const applyFiltersOnSampleData = (items, { category, search, minPrice, maxPrice }) => {
  return items.filter((item) => {
    const categoryOk = !category || item.category === category;
    const searchOk =
      !search ||
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());
    const minOk = !minPrice || item.price >= Number(minPrice);
    const maxOk = !maxPrice || item.price <= Number(maxPrice);

    return categoryOk && searchOk && minOk && maxOk;
  });
};

const getProducts = async (req, res) => {
  const { category, search, minPrice, maxPrice } = req.query;
  const filter = {};

  if (category) {
    filter.category = category;
  }

  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } }
    ];
  }

  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  try {
    const products = await Product.find(filter).sort({ createdAt: -1 });
    return res.json(products);
  } catch (error) {
    const fallbackProducts = sampleProducts.map((item, index) => ({
      ...item,
      _id: `sample-${index + 1}`
    }));
    const filteredFallback = applyFiltersOnSampleData(fallbackProducts, {
      category,
      search,
      minPrice,
      maxPrice
    });

    return res.json(filteredFallback);
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    return res.json(product);
  } catch (error) {
    const sampleProduct = sampleProducts
      .map((item, index) => ({ ...item, _id: `sample-${index + 1}` }))
      .find((item) => item._id === req.params.id);

    if (!sampleProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    return res.json(sampleProduct);
  }
};

const createProduct = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const product = await Product.create(req.body);
  res.status(201).json(product);
};

const updateProduct = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const product = await Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  Object.assign(product, req.body);
  const updatedProduct = await product.save();
  res.json(updatedProduct);
};

const deleteProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  await product.deleteOne();
  res.json({ message: 'Product deleted successfully' });
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
