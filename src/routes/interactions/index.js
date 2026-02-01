const router = require('express').Router();
const interaction = require('./interactions');

router.get('/', interaction.getInteractions);
router.put('/:id', interaction.updateInteraction);
router.get('/find', interaction.findInteraction);
router.post('/create', interaction.createInteraction);

module.exports = router;