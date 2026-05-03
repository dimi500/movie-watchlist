const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const {
  createMovie,
  getMovies,
  getMovie,
  updateMovie,
  deleteMovie
} = require('../controllers/movieController');

router.post('/', authMiddleware, createMovie);
router.get('/', getMovies);
router.get('/:id', getMovie);
router.put('/:id', authMiddleware, updateMovie);
router.delete('/:id', authMiddleware, deleteMovie);

module.exports = router;