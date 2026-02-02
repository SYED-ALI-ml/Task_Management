const express = require('express');
const cors = require('cors');
const { initDatabase, getAll, getById, create, update, remove, bulkCreate, TABLES } = require('./db.cjs');
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json({ limit: '50mb' })); // Support large payloads

// Initialize DB
initDatabase();

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date() });
});

// Generic CRUD routes for all tables
TABLES.forEach(table => {
    const route = `/${table}`;

    // Get All
    app.get(route, (req, res) => {
        getAll(table, (err, items) => {
            if (err) return res.status(500).json({ error: err.message });
            // Support simple filtering ?status=active
            const filters = req.query;
            let result = items;

            if (Object.keys(filters).length > 0) {
                result = items.filter(item => {
                    return Object.keys(filters).every(key => item[key] == filters[key]);
                });
            }

            res.json(result);
        });
    });

    // Get One
    app.get(`${route}/:id`, (req, res) => {
        getById(table, req.params.id, (err, item) => {
            if (err) return res.status(500).json({ error: err.message });
            if (!item) return res.status(404).json({ error: 'Not found' });
            res.json(item);
        });
    });

    // Create
    app.post(route, (req, res) => {
        const item = req.body;
        if (!item.id) {
            // Generate basic ID if missing (though frontend usually provides it in this app)
            item.id = Math.random().toString(36).substr(2, 9);
        }
        create(table, item, (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json(item);
        });
    });

    // Bulk Create (for seeding)
    app.post(`${route}/bulk`, (req, res) => {
        const items = req.body; // Array of items
        if (!Array.isArray(items)) return res.status(400).json({ error: 'Expected array' });

        bulkCreate(table, items, (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ count: items.length });
        });
    });

    // Update
    app.put(`${route}/:id`, (req, res) => {
        const item = req.body;
        // Ensure ID matches
        if (item.id && item.id !== req.params.id) {
            return res.status(400).json({ error: 'ID mismatch' });
        }
        item.id = req.params.id;

        update(table, req.params.id, item, (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(item);
        });
    });

    // Delete
    app.delete(`${route}/:id`, (req, res) => {
        remove(table, req.params.id, (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.status(204).send();
        });
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Database is peristent at server/database.sqlite`);
});
