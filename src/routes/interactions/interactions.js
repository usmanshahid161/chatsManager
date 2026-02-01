const Interaction = require('../../services/Interaction');

exports.createInteraction = async (req, res) => {
  const interaction = await Interaction.create({});
  res.json(interaction);
};

exports.getInteractions = async (req, res) => {
  const interactions = await Interaction.getAll();
  res.json(interactions);
};

exports.updateInteraction = async (req, res) => {
  const id = "123456";
  const data = {}
  const interactions = await Interaction.update(id, data);
  res.json(interactions);
};

exports.findInteraction = async (req, res) => {
  let query = req.query;
  const interactions = await Interaction.find(query);
  res.json(interactions);
};

