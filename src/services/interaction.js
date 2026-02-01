const Interaction = require("../models/Interaction")

exports.create = function (data) {
  const interaction = new Interaction(data);
  return interaction.save();
}

exports.find = function (query, sort = -1) {
  return Interaction.findOne( query ).sort({createdAt: sort});
}

exports.update = function (id, data) {
  return Interaction.findOneAndUpdate({ _id: id }, data)
}

exports.getAll = function () {
  return Interaction.find().sort({createdAt: -1});
}
