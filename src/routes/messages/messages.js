const Message = require('../../services/messages');

exports.createMessage = async (req, res) => {
  const message = await Message.create({});
  res.json(message);
};

exports.updateMessage = async (req, res) => {
  const id = "123456";
  const data = {}
  const message = await Message.update(id, data);
  res.json(message);
};

exports.findMessage = async (req, res) => {
  const id = "123456";
  const message = await Message.find(id);
  res.json(message);
};

