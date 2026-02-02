const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const dbPath = path.resolve(__dirname, '../database.sqlite');
const db = new sqlite3.Database(dbPath);

const TABLES = [
    'tasks', 'users', 'leaves', 'holidays', 'attendance', 'notifications',
    'ideas', 'projects', 'teams', 'leads', 'contacts', 'companies',
    'products', 'quotations', 'activities', 'companyLinks', 'supportTickets',
    'activityLogs', 'wallets', 'transactions', 'subscriptionPlans', 'aiUsageLogs'
];

function initDatabase() {
    db.serialize(() => {
        TABLES.forEach(table => {
            // Create table with id as primary key and data as JSON text
            db.run(`CREATE TABLE IF NOT EXISTS ${table} (
                id TEXT PRIMARY KEY,
                data TEXT
            )`);
        });
    });
    console.log('Database initialized with tables:', TABLES.join(', '));
}

function getAll(table, callback) {
    db.all(`SELECT data FROM ${table}`, [], (err, rows) => {
        if (err) return callback(err);
        const items = rows.map(row => JSON.parse(row.data));
        callback(null, items);
    });
}

function getById(table, id, callback) {
    db.get(`SELECT data FROM ${table} WHERE id = ?`, [id], (err, row) => {
        if (err) return callback(err);
        if (!row) return callback(null, null);
        callback(null, JSON.parse(row.data));
    });
}

function create(table, item, callback) {
    const id = item.id;
    const data = JSON.stringify(item);
    db.run(`INSERT INTO ${table} (id, data) VALUES (?, ?)`, [id, data], function (err) {
        if (err) return callback(err);
        callback(null, item);
    });
}

function update(table, id, item, callback) {
    const data = JSON.stringify(item);
    db.run(`UPDATE ${table} SET data = ? WHERE id = ?`, [data, id], function (err) {
        if (err) return callback(err);
        callback(null, item);
    });
}

function remove(table, id, callback) {
    db.run(`DELETE FROM ${table} WHERE id = ?`, [id], function (err) {
        if (err) return callback(err);
        callback(null);
    });
}

function bulkCreate(table, items, callback) {
    if (items.length === 0) return callback(null);
    db.serialize(() => {
        const stmt = db.prepare(`INSERT OR REPLACE INTO ${table} (id, data) VALUES (?, ?)`);
        items.forEach(item => {
            stmt.run(item.id, JSON.stringify(item));
        });
        stmt.finalize(callback);
    });
}

module.exports = {
    db,
    initDatabase,
    getAll,
    getById,
    create,
    update,
    remove,
    bulkCreate,
    TABLES
};
