// Monolithic Backend - whish-list ke liye
import express from 'express';
import sqlite3 from 'sqlite3';
import cors from 'cors';
const app = express();
app.use(cors());
app.use(express.json());

// Ek hi Database file me sab kuch
const db = new sqlite3.Database('wishlist.db');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS wishlists (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, description TEXT)`);
  db.run(`CREATE TABLE IF NOT EXISTS items (id INTEGER PRIMARY KEY AUTOINCREMENT, wishlist_id INTEGER, title TEXT, price INTEGER, url TEXT, claimed_by TEXT)`);
});

app.get('/api/wishlists', (req, res) => {
  db.all(`SELECT * FROM wishlists ORDER BY id DESC`, [], (err, rows) => res.json(rows));
});

app.post('/api/wishlists', (req, res) => {
  const { title, description } = req.body;
  db.run(`INSERT INTO wishlists (title, description) VALUES (?,?)`, [title, description], function(err) {
    res.json({ id: this.lastID, title, description });
  });
});

app.get('/api/wishlists/:id', (req, res) => {
  db.get(`SELECT * FROM wishlists WHERE id=?`, [req.params.id], (err, list) => {
    db.all(`SELECT * FROM items WHERE wishlist_id=?`, [req.params.id], (err, items) => {
      res.json({ ...list, items });
    });
  });
});

app.post('/api/wishlists/:id/items', (req, res) => {
  const { title, price, url } = req.body;
  db.run(`INSERT INTO items (wishlist_id, title, price, url) VALUES (?,?,?,?)`, [req.params.id, title, price, url], function(err) {
    res.json({ id: this.lastID, title, price, url });
  });
});

app.post('/api/items/:id/claim', (req, res) => {
  const { name } = req.body;
  db.run(`UPDATE items SET claimed_by=? WHERE id=?`, [name, req.params.id], () => res.json({ success: true }));
});

app.listen(3000, () => console.log('Backend chal gaya http://localhost:3000'));