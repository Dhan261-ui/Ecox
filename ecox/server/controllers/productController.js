import { dbStore } from '../config/store.js';

export const getProducts = (req, res) => {
  try {
    const { search, category, condition, minScore, minPrice, maxPrice, sort, page = 1, limit = 12 } = req.query;
    const products = dbStore.getProducts({ search, category, condition, minScore, minPrice, maxPrice, sort });
    
    const startIndex = (Number(page) - 1) * Number(limit);
    const paginated = products.slice(startIndex, startIndex + Number(limit));

    res.json({
      success: true,
      count: products.length,
      page: Number(page),
      totalPages: Math.ceil(products.length / Number(limit)) || 1,
      data: paginated
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getProductById = (req, res) => {
  try {
    const product = dbStore.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    
    // Also fetch related products in same category
    const related = dbStore.products
      .filter(p => p.category === product.category && p._id !== product._id)
      .slice(0, 3);

    res.json({
      success: true,
      data: product,
      related
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createProduct = (req, res) => {
  try {
    const product = dbStore.createProduct(req.body);
    res.status(201).json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateProduct = (req, res) => {
  try {
    const product = dbStore.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    Object.assign(product, req.body);
    res.json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteProduct = (req, res) => {
  try {
    const index = dbStore.products.findIndex(p => p._id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    dbStore.products.splice(index, 1);
    res.json({ success: true, message: 'Product removed' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
