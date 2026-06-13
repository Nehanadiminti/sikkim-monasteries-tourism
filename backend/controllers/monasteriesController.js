const { db } = require('../db/database');

function parseJSON(field) {
  try { return JSON.parse(field); } catch { return []; }
}

function formatMonastery(m) {
  return { ...m, highlights: parseJSON(m.highlights), tags: parseJSON(m.tags) };
}

function getAll(req, res, next) {
  try {
    const { district, sect, search } = req.query;
    let query = 'SELECT * FROM monasteries WHERE 1=1';
    const params = [];

    if (district) { query += ' AND district = ?'; params.push(district); }
    if (sect)     { query += ' AND sect = ?';     params.push(sect); }
    if (search)   { query += ' AND (name LIKE ? OR description LIKE ?)'; params.push(`%${search}%`, `%${search}%`); }
    query += ' ORDER BY id ASC';

    const rows = db.prepare(query).all(...params);

    const result = rows.map(m => {
      const { avg, count } = db.prepare(
        'SELECT AVG(rating) as avg, COUNT(*) as count FROM reviews WHERE monastery_id = ?'
      ).get(m.id);
      return { ...formatMonastery(m), avgRating: Math.round((avg || 0) * 10) / 10, reviewCount: count };
    });

    res.json(result);
  } catch (err) { next(err); }
}

function getOne(req, res, next) {
  try {
    const m = db.prepare('SELECT * FROM monasteries WHERE id = ?').get(req.params.id);
    if (!m) return res.status(404).json({ message: 'Monastery not found' });

    const reviews = db.prepare(`
      SELECT r.*, u.name as user_name FROM reviews r
      JOIN users u ON r.user_id = u.id
      WHERE r.monastery_id = ? ORDER BY r.created_at DESC
    `).all(m.id);

    const avgRating = reviews.length
      ? Math.round((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) * 10) / 10
      : 0;

    res.json({ ...formatMonastery(m), reviews, avgRating, reviewCount: reviews.length });
  } catch (err) { next(err); }
}

function create(req, res, next) {
  try {
    const { name, district, sect, altitude, founded, description, highlights, best_season, image_url, tags } = req.body;
    if (!name || !district || !sect)
      return res.status(400).json({ message: 'name, district and sect are required' });

    const result = db.prepare(`
      INSERT INTO monasteries (name, district, sect, altitude, founded, description, highlights, best_season, image_url, tags)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      name, district, sect, altitude, founded, description,
      JSON.stringify(highlights || []), best_season, image_url, JSON.stringify(tags || [])
    );

    const created = db.prepare('SELECT * FROM monasteries WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(formatMonastery(created));
  } catch (err) { next(err); }
}

function update(req, res, next) {
  try {
    const existing = db.prepare('SELECT id FROM monasteries WHERE id = ?').get(req.params.id);
    if (!existing) return res.status(404).json({ message: 'Monastery not found' });

    const { name, district, sect, altitude, founded, description, highlights, best_season, image_url, tags } = req.body;
    db.prepare(`
      UPDATE monasteries SET name=?, district=?, sect=?, altitude=?, founded=?,
      description=?, highlights=?, best_season=?, image_url=?, tags=? WHERE id=?
    `).run(
      name, district, sect, altitude, founded, description,
      JSON.stringify(highlights || []), best_season, image_url,
      JSON.stringify(tags || []), req.params.id
    );

    const updated = db.prepare('SELECT * FROM monasteries WHERE id = ?').get(req.params.id);
    res.json(formatMonastery(updated));
  } catch (err) { next(err); }
}

function remove(req, res, next) {
  try {
    const existing = db.prepare('SELECT id FROM monasteries WHERE id = ?').get(req.params.id);
    if (!existing) return res.status(404).json({ message: 'Monastery not found' });
    db.prepare('DELETE FROM monasteries WHERE id = ?').run(req.params.id);
    res.json({ message: 'Monastery deleted' });
  } catch (err) { next(err); }
}

module.exports = { getAll, getOne, create, update, remove };
