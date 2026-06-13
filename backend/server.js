const express = require('express');
const cors    = require('cors');
const { PORT } = require('./config/config');
const { initDB } = require('./db/database');
const errorHandler = require('./middleware/errorHandler');

// Init DB
initDB();

const app = express();

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use('/api/auth',         require('./routes/auth'));
app.use('/api/monasteries',  require('./routes/monasteries'));
app.use('/api/reviews',      require('./routes/reviews'));
app.use('/api/favourites',   require('./routes/favourites'));

// ─── Health check ─────────────────────────────────────────────────────────────
app.get('/api/health', (_, res) => res.json({ status: 'ok', app: 'Sacred Sikkim API' }));

// ─── Error Handler ────────────────────────────────────────────────────────────
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🏔️  Sacred Sikkim API running on http://localhost:${PORT}`);
});
