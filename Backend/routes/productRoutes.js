const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const authMiddleware =
  require('../middlewares/authMiddleware');
const adminMiddleware =
  require('../middlewares/adminMiddleware');
router.post('/', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ 
      message: error.message,
    });
  }
});
 
router.get('/', async (req, res) => {

  try {

    const products = await Product.find();

    res.json(products);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});


// =======================================
// FEATURED PRODUCTS
// GET /api/products/featured
// =======================================

router.get('/featured', async (req, res) => {

  try {

    const products = await Product.find({
      featured: true,
    });

    res.json(products);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});
router.get('/search/:keyword', async (req, res) => {
  try {
    const keyword = req.params.keyword;
    const products = await Product.find({
      $or: [
        {
          name: {
            $regex: keyword,
            $options: 'i',
          },
        },

        {
          category: {
            $regex: keyword,
            $options: 'i',
          },
        },

      ],

    });

    res.json(products);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});
router.get('/:id', async (req, res) => {

  try {

    const product = await Product.findById(
      req.params.id
    );

    if (!product) {

      return res.status(404).json({
        message: 'Product not found',
      });

    }

    res.json(product);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

router.put('/:id', async (req, res) => {

  try {

    const product =
      await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.json(product);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

router.delete('/:id', async (req, res) => {

  try {

    await Product.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: 'Product deleted',
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

module.exports = router;