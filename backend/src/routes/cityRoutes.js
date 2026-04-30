const express = require('express');
const router = express.Router();
const CityController = require('../controllers/CityController');

router.get('/', CityController.index);
router.get('/:id', CityController.show);
router.post('/', CityController.store);
router.put('/:id', CityController.update);
router.delete('/:id', CityController.destroy);

module.exports = router;
