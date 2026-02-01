const Interaction = require('../models/Interaction');

exports.getInteractions = async (req, res) => {
  const interactions = await Interaction.find().populate('contactId');
  res.json(interactions);
};

exports.updateInteraction = async (req, res) => {
  const interaction = await Interaction.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(interaction);
};
