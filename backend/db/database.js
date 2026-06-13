// Uses Node.js built-in SQLite (Node 22.5+) — no npm install needed!
// Run with: node --experimental-sqlite server.js
const { DatabaseSync } = require('node:sqlite');
const path = require('path');
const bcrypt = require('bcryptjs');
const { DB_PATH } = require('../config/config');

const db = new DatabaseSync(path.resolve(__dirname, '..', DB_PATH));

function initDB() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      name        TEXT    NOT NULL,
      email       TEXT    NOT NULL UNIQUE,
      password    TEXT    NOT NULL,
      role        TEXT    NOT NULL DEFAULT 'user',
      created_at  TEXT    DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS monasteries (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      name        TEXT    NOT NULL,
      district    TEXT    NOT NULL,
      sect        TEXT    NOT NULL,
      altitude    TEXT,
      founded     TEXT,
      description TEXT,
      highlights  TEXT,
      best_season TEXT,
      image_url   TEXT,
      tags        TEXT,
      created_at  TEXT    DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id              INTEGER PRIMARY KEY AUTOINCREMENT,
      monastery_id    INTEGER NOT NULL,
      user_id         INTEGER NOT NULL,
      rating          INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
      comment         TEXT,
      created_at      TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (monastery_id) REFERENCES monasteries(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id)      REFERENCES users(id)       ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS favourites (
      id              INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id         INTEGER NOT NULL,
      monastery_id    INTEGER NOT NULL,
      created_at      TEXT DEFAULT (datetime('now')),
      UNIQUE(user_id, monastery_id),
      FOREIGN KEY (user_id)      REFERENCES users(id)       ON DELETE CASCADE,
      FOREIGN KEY (monastery_id) REFERENCES monasteries(id) ON DELETE CASCADE
    );
  `);

  seedIfEmpty();
}

function seedIfEmpty() {
  const { c } = db.prepare('SELECT COUNT(*) as c FROM monasteries').get();
  if (c > 0) return;

  console.log('🌱 Seeding database...');

  const hashedPassword = bcrypt.hashSync('admin123', 10);
  db.prepare(
    'INSERT OR IGNORE INTO users (name, email, password, role) VALUES (?, ?, ?, ?)'
  ).run('Admin', 'admin@sacredsikkim.com', hashedPassword, 'admin');

  const monasteries = [
    {
      name: 'Rumtek Monastery', district: 'East', sect: 'Kagyu', altitude: '1680m', founded: '1740',
      description: 'One of the largest and most significant monasteries in Sikkim, Rumtek is the seat of the Kagyu lineage. Perched on a ridge overlooking Gangtok, it houses sacred relics and rare Tibetan texts.',
      highlights: JSON.stringify(['Black Hat Dance', 'Golden Stupa', 'Dharma Chakra Centre']),
      best_season: 'Oct – Mar',
      image_url: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80',
      tags: JSON.stringify(['Popular', 'Sacred']),
    },
    {
      name: 'Pemayangtse Monastery', district: 'West', sect: 'Nyingma', altitude: '2085m', founded: '1705',
      description: 'One of the oldest and most revered monasteries in Sikkim. Its three-storey structure houses magnificent thangkas and a seven-tiered wooden sculpture of Guru Rinpoche\'s celestial abode.',
      highlights: JSON.stringify(['Wooden Zangdog Palri', 'Annual Cham Dances', 'Panoramic Kanchenjunga View']),
      best_season: 'Sept – May',
      image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      tags: JSON.stringify(['Heritage', 'UNESCO Nominated']),
    },
    {
      name: 'Tashiding Monastery', district: 'West', sect: 'Nyingma', altitude: '1650m', founded: '1717',
      description: 'Considered the most sacred monastery in Sikkim, Tashiding crowns a conical hill between two rivers. The famous Bumchu festival draws pilgrims from across the Himalayas.',
      highlights: JSON.stringify(['Bumchu Festival', 'Sacred Chortens', 'Pilgrimage Hill']),
      best_season: 'Feb – Apr',
      image_url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
      tags: JSON.stringify(['Most Sacred', 'Pilgrimage']),
    },
    {
      name: 'Enchey Monastery', district: 'East', sect: 'Nyingma', altitude: '1840m', founded: '1909',
      description: 'Enchey means "solitary temple". Situated in the heart of Gangtok, this monastery is built on a site blessed by Lama Druptob Karchen. Its annual Cham dance is among the most watched in Sikkim.',
      highlights: JSON.stringify(['Cham Dance Festival', 'Scenic Gangtok View', 'Ancient Scriptures']),
      best_season: 'Dec – Feb',
      image_url: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?w=800&q=80',
      tags: JSON.stringify(['City Monastery', 'Dance Festival']),
    },
    {
      name: 'Ralang Monastery', district: 'South', sect: 'Karma Kagyu', altitude: '1600m', founded: '1768',
      description: 'Home to magnificent wall paintings and sacred relics, Ralang is one of South Sikkim\'s oldest monasteries. It celebrates the grand Pang Lhabsol festival honouring Mt. Kanchenjunga.',
      highlights: JSON.stringify(['Pang Lhabsol Festival', 'Wall Paintings', 'Kanchenjunga Worship']),
      best_season: 'Aug – Oct',
      image_url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80',
      tags: JSON.stringify(['South Sikkim', 'Festivals']),
    },
    {
      name: 'Yumthang Gompa', district: 'North', sect: 'Nyingma', altitude: '3564m', founded: '1850',
      description: 'Set in the Valley of Flowers, Yumthang Gompa is one of the highest monasteries in Sikkim. Surrounded by rhododendrons and snow peaks, it offers a profoundly spiritual experience.',
      highlights: JSON.stringify(['Valley of Flowers', 'Snow Peaks View', 'Solitary Retreat']),
      best_season: 'Apr – Jun',
      image_url: 'https://images.unsplash.com/photo-1571401835393-8c98277a6b64?w=800&q=80',
      tags: JSON.stringify(['High Altitude', 'Remote', 'Nature']),
    },
  ];

  const insert = db.prepare(`
    INSERT INTO monasteries (name, district, sect, altitude, founded, description, highlights, best_season, image_url, tags)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const m of monasteries) {
    insert.run(m.name, m.district, m.sect, m.altitude, m.founded, m.description, m.highlights, m.best_season, m.image_url, m.tags);
  }

  console.log(`✅ Seeded ${monasteries.length} monasteries`);
}

module.exports = { db, initDB };
