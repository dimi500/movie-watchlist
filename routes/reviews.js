const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const {
  createReview,
  getReviews,
  getReview,
  updateReview,
  deleteReview
} = require('../controllers/reviewController');

router.post('/', authMiddleware, createReview);
router.get('/movie/:movieId', getReviews);
router.get('/:id', getReview);
router.put('/:id', authMiddleware, updateReview);
router.delete('/:id', authMiddleware, deleteReview);

module.exports = router;