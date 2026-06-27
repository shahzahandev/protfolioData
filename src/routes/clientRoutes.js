const express = require('express');
const { clientController, getClient } = require('../controller/clientController');
const router = express.Router();

router.post('/message', clientController);
router.get('/allClient', getClient);

module.exports = router;