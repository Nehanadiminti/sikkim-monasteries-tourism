const bcrypt = require('bcryptjs');
const jwt    = require('jsonwebtoken');
const { db } = require('../db/database');
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../config/config');

const genToken = (id) => jwt.sign({ id }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

function register(req, res, next) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: 'All fields are required' });

    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existing) return res.status(409).json({ message: 'Email already registered' });

    const hashed = bcrypt.hashSync(password, 10);
    const result = db.prepare(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)'
    ).run(name, email, hashed);

    const user = { id: result.lastInsertRowid, name, email, role: 'user' };
    res.status(201).json({ user, token: genToken(user.id) });
  } catch (err) { next(err); }
}

function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: 'Email and password required' });

    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!user || !bcrypt.compareSync(password, user.password))
      return res.status(401).json({ message: 'Invalid credentials' });

    const { password: _pw, ...safeUser } = user;
    res.json({ user: safeUser, token: genToken(user.id) });
  } catch (err) { next(err); }
}

function getMe(req, res) {
  res.json({ user: req.user });
}

module.exports = { register, login, getMe };
