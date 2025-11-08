const express = require('express');
const router = express.Router();
const controller = require('../controllers/vehiculo02.controller');

router.get('/create02', controller.create);
router.post('/', controller.store);

router.get('/', controller.index);
router.get('/:id', controller.show);

router.get('/:id/edit02', controller.edit);
router.put('/:id', controller.update);

router.delete('/:id', controller.destroy);
module.exports = router;