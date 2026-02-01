const Contact = require('../models/Contact');
const Interaction = require('../models/Interaction');
const Message = require('../models/Message');

async function findOrCreateContact(phone) {
  let contact = await Contact.findOne({ phone });
  if (!contact) {
    contact = await Contact.create({ phone });
  }
  return contact;
}

async function findOrCreateInteraction(contactId) {
  let interaction = await Interaction.findOne({
    contactId
  });

  if (!interaction) {
    interaction = await Interaction.create({
      contactId,
      channel: 'whatsapp',
      status: 'open',
      lastMessageAt: new Date()
    });
  }
  return interaction;
}

async function saveMessage(data) {
  return Message.create(data);
}

module.exports = {
  findOrCreateContact,
  findOrCreateInteraction,
  saveMessage
};
