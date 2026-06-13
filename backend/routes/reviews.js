const router = require('express').Router();
const { getReviews, addReview, deleteReview } = require('../controllers/reviewsController');
const { protect } = require('../middleware/authMiddleware');

router.get('/:monasteryId',    getReviews);
router.post('/:monasteryId',   protect, addReview);
router.delete('/:id',          protect, deleteReview);

module.exports = router;
