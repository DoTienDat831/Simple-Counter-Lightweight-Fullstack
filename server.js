const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
const PORT = 3000;

// Configure Middleware
app.use(cors());
app.use(express.json());

// Initialize the SQLite database (Save it to the counter.db file).
const db = new sqlite3.Database('./counter.db', (err) => {
    if (err) console.error("Connection error DB:", err.message);
});

// Create a table and initialize default values.
db.serialize(() => {
    db.run("CREATE TABLE IF NOT EXISTS counter (id INTEGER PRIMARY KEY, value INTEGER)");
    db.get("SELECT value FROM counter WHERE id = 1", (err, row) => {
        if (!row) {
            db.run("INSERT INTO counter (id, value) VALUES (1, 0)");
        }
    });
});

// API Load: Return current value
app.get('/load', (req, res) => {
    db.get("SELECT value FROM counter WHERE id = 1", (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ value: row ? row.value : 0 });
    });
});

// API Save: Update new value
app.post('/save', (req, res) => {
    const newValue = req.body.value;
    db.run("UPDATE counter SET value = ? WHERE id = 1", [newValue], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true, message: "Saved!" });
    });
});

// API Reset: Reset value to 0
app.post('/reset', (req, res) => {
    // Frontend gửi yêu cầu với giá trị 0 (hoặc server tự set về 0)
    const resetValue = req.body.value === 0 ? 0 : 0; 
    db.run("UPDATE counter SET value = ? WHERE id = 1", [resetValue], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true, value: 0, message: "Reset!" });
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Backend Server: http://localhost:${PORT}`);
});