const router = require('express').Router();
const message = require('./messages');

router.put('/:id', message.updateMessage);
router.get('/:id', message.findMessage);
router.post('/create', message.createMessage);

module.exports = router;