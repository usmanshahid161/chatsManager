const Message = require('../models/Message');

exports.getMessages = async (req, res) => {
  const messages = await Message.find({
    interactionId: req.params.interactionId
  }).sort({ createdAt: 1 });

  res.json(messages);
};

exports.updateMessage = async (req, res) => {
  const message = await Message.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(message);
};
