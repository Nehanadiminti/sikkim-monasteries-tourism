const router = require('express').Router();
const { getFavourites, addFavourite, removeFavourite } = require('../controllers/favouritesController');
const { protect } = require('../middleware/authMiddleware');

router.get('/',      protect, getFavourites);
router.post('/:id',  protect, addFavourite);
router.delete('/:id',protect, removeFavourite);

module.exports = router;
