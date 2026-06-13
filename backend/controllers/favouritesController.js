const { db } = require('../db/database');

function getFavourites(req, res, next) {
  try {
    const favs = db.prepare(`
      SELECT m.* FROM favourites f
      JOIN monasteries m ON f.monastery_id = m.id
      WHERE f.user_id = ? ORDER BY f.created_at DESC
    `).all(req.user.id);
    res.json(favs);
  } catch (err) { next(err); }
}

function addFavourite(req, res, next) {
  try {
    db.prepare(
      'INSERT OR IGNORE INTO favourites (user_id, monastery_id) VALUES (?, ?)'
    ).run(req.user.id, req.params.id);
    res.status(201).json({ message: 'Added to favourites' });
  } catch (err) { next(err); }
}

function removeFavourite(req, res, next) {
  try {
    db.prepare(
      'DELETE FROM favourites WHERE user_id = ? AND monastery_id = ?'
    ).run(req.user.id, req.params.id);
    res.json({ message: 'Removed from favourites' });
  } catch (err) { next(err); }
}

module.exports = { getFavourites, addFavourite, removeFavourite };
