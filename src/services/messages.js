const Messages = require("../models/Message")

exports.create = function (data) {
    const Message = new Messages(data);
  return Message.save();
}

exports.find = function (id, sort = -1) {
  return Messages.findOne({ _id:id }).sort({createdAt: sort});
}

exports.update = function (id, data) {
  return Messages.findOneAndUpdate({ _id: id }, data)
}

exports.getAll = function () {
  return Messages.find().sort({createdAt: -1});
}

exports.getMessagesByInteraction = function (interactionId, offset) {
  return Messages.paginate({ interactionId }, {
    sort: { createdAt: -1 },
    offset: Number.parseInt(offset),
    limit: 20
  })
}

