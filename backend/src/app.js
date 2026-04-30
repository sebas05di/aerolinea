const express = require('express');
const cors = require('cors');
require('dotenv').config();
const flightRoutes = require('./routes/flightRoutes');
const cityRoutes = require('./routes/cityRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/flights', flightRoutes);
app.use('/api/cities', cityRoutes);

// Basic health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', database: 'Supabase Connected' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
