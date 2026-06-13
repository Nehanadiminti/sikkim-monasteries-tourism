const { db } = require('../db/database');

function getReviews(req, res, next) {
  try {
    const reviews = db.prepare(`
      SELECT r.*, u.name as user_name FROM reviews r
      JOIN users u ON r.user_id = u.id
      WHERE r.monastery_id = ? ORDER BY r.created_at DESC
    `).all(req.params.monasteryId);
    res.json(reviews);
  } catch (err) { next(err); }
}

function addReview(req, res, next) {
  try {
    const { rating, comment } = req.body;
    const { monasteryId } = req.params;

    if (!rating || rating < 1 || rating > 5)
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });

    const existing = db.prepare(
      'SELECT id FROM reviews WHERE monastery_id = ? AND user_id = ?'
    ).get(monasteryId, req.user.id);
    if (existing) return res.status(409).json({ message: 'You have already reviewed this monastery' });

    const result = db.prepare(
      'INSERT INTO reviews (monastery_id, user_id, rating, comment) VALUES (?, ?, ?, ?)'
    ).run(monasteryId, req.user.id, rating, comment);

    const review = db.prepare(`
      SELECT r.*, u.name as user_name FROM reviews r
      JOIN users u ON r.user_id = u.id WHERE r.id = ?
    `).get(result.lastInsertRowid);

    res.status(201).json(review);
  } catch (err) { next(err); }
}

function deleteReview(req, res, next) {
  try {
    const review = db.prepare('SELECT * FROM reviews WHERE id = ?').get(req.params.id);
    if (!review) return res.status(404).json({ message: 'Review not found' });

    if (review.user_id !== req.user.id && req.user.role !== 'admin')
      return res.status(403).json({ message: 'Not authorised' });

    db.prepare('DELETE FROM reviews WHERE id = ?').run(req.params.id);
    res.json({ message: 'Review deleted' });
  } catch (err) { next(err); }
}

module.exports = { getReviews, addReview, deleteReview };
