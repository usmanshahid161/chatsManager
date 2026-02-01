const mongoose = require('mongoose');

const mongoosePaginate = require('mongoose-paginate-v2');

const messageSchema = new mongoose.Schema({
  interactionId: {
    type: String,
    required: true
  },
  channelMessageId: {
    type: String,
    default: null
  },
  message: {
    type: String,
    default: null
  },
  messageType: {
    type: String,
    required: true
  },
  recipient: {
    type: String,
    required: true
  },
  extension: {
    type: String,
    required: true
  },
  channel: {
    type: String,
    required: true
  },
  author: {
    id: {
      type: String,
      required: true
    },
    name: {
      type: String,
      default: null
    },
    role: {
      type: String,
      required: true
    }
  },
  direction: {
    type: Number,
    required: true
  },
  readBy: {
    type: Array,
    default: []
  },
  forwarded: {
    type: Boolean,
    default: false
  },
  isChild: {
    type: Boolean,
    default: false

  },
  parentId: {
    type: String,
    default: null
  },
  queue: {
    type: String
  },
  status: {
    message: {
      type: String,
      default: null
    },
    remarks: {
      type: String,
      default: null
    },
    error: {
      statusCode: {
        type: String,
        default: null
      },
      statusText: {
        type: String,
        default: null
      }
    }
  },
  isDeleted: {
    type: Boolean,
    default: false
  },
  attachments: [{
    _id: false,
    type: { type: String },
    data: { type: Object }
  }],
  extraPayload: {
    type: Object,
    default: {}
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

const Message = mongoose.model('messages', messageSchema);
module.exports = Message;
