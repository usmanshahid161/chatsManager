const mongoose = require('mongoose');

const mongoosePaginate = require('mongoose-paginate-v2');

const messageSchema = new mongoose.Schema({
  interactionId: {
    type: String,
    required: false
  },
  name: {
    type: String,
    default: true
  },
  phone: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: false
  },
  notes: {
    type: String,
    required: false
  },
  data: {
    type: Object,
    required: false
  }
}, {
  timestamps: true
});


messageSchema.plugin(mongoosePaginate);
messageSchema.index({'extraPayload.threadId':1});
messageSchema.index({ message: 'text' });
messageSchema.index({ createdAt: -1 })
messageSchema.index({ createdAt: 1 })
messageSchema.index({ updatedAt: -1 })
messageSchema.index({ updatedAt: 1 })
messageSchema.index({ interactionId: -1 , createdAt:1 })
messageSchema.index({ createdAt:1, interactionId: -1  })

const Contact = mongoose.model('messages', messageSchema);
module.exports = Contact;
