const express = require('express');
const router = express.Router();
const FlightController = require('../controllers/FlightController');

// Public routes
router.get('/', FlightController.index);
router.get('/:id', FlightController.show);

// Admin routes (In a real app, add AuthMiddleware here)
router.post('/', FlightController.store);
router.put('/:id', FlightController.update);
router.delete('/:id', FlightController.destroy);

module.exports = router;
