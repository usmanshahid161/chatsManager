const mongoose = require('mongoose');

const mongoosePaginate = require('mongoose-paginate-v2');

const interactionSchema = new mongoose.Schema({
  caller: {
    id: {
      type: String,
      required: true
    },
    username: {
      type: String,
      default: null
    },
    name: {
      type: String,
      default: null
    },
    pictureURL: {
      type: String,
      default: null
    }
  },
  participants: [{
    _id: false,
    id: { type: String },
    name: { type: String },
    role: { type: String },
    email: { type: String },
    joinDtTime: { type: String, default: '0000-00-00 00:00:00' },
    leaveDtTime: { type: String, default: '0000-00-00 00:00:00' },
    isAdmin: { type: Boolean, default: false },
    status: { type: Boolean, default: false },
    firstResponseTime: { type: Number, default: 0 },
    averageResponseTime: { type: Number, default: 0 },
    evaluatedBy: { type: String, default: null },
    evaluatedFormId: { type: String, default: null },
    evaluationStatus: { type: String, default: null },
    customId: { type: String },
    location: { type: String, default: null }
  }],
  extension: {
    type: String,
    required: true
  },
  postId: {   // it will only show up in comment type interactions
    type: String,
  },
  queue: {
    inQueue: {
      type: Boolean,
      default: false
    },
    name: {
      type: String,
      default: null
    },
    startDtTime: {
      type: String,
      default: '0000-00-00 00:00:00'
    },
    endDtTime: {
      type: String,
      default: '0000-00-00 00:00:00'
    },
    duration: {
      type: Number,
      default: 0
    },
    ringTime: {
      type: Number,
      default: 0
    }
  },
  pageQueue: {
    type: String,
    default: null
  },
  channelQueue: {
    type: String,
    default: null
  },
  bot: {
    active: { type: Boolean, default: false },
    status: { type: Boolean, default: false },
    journey: { type: Boolean, default: false },
    hangup: {
      type: Boolean,
      default: false
    },
    startDtTime: {
      type: String,
      default: '0000-00-00 00:00:00',
    },
    endDtTime: {
      type: String,
      default: '0000-00-00 00:00:00'
    },
    duration: {
      type: Number,
      default: 0
    },
  },
  direction: {
    type: Number,
    default: 0
  },
  transfer: {
    status: {
      type: Boolean,
      default: false
    },
    details: [{
      _id: false,
      type: {
        type: String
      },
      from: {
        type: Object
      },
      to: {
        type: Object
      },
      startDtTime: {
        type: String,
        default: '0000-00-00 00:00:00'
      },
      endDtTime: {
        type: String,
        default: '0000-00-00 00:00:00'
      },
      success: {
        type: Boolean
      },
      reason: {
        type: String
      }
    }]
  },
  shared: {
    status: {
      type: Boolean,
      default: false
    },
    details: [{
      _id: false,
      from: {
        type: Object
      },
      to: {
        type: Object
      },
      startDtTime: {
        type: String,
        default: '0000-00-00 00:00:00'
      },
      endDtTime: {
        type: String,
        default: '0000-00-00 00:00:00'
      },
      success: {
        type: Boolean
      },
      reason: {
        type: String
      }
    }]
  },
  firstResponseTime: {
    type: Number,
    default: 0
  },
  averageResponseTime: {
    type: Number,
    default: 0
  },
  completedDtTime: {
    type: String,
    default: '0000-00-00 00:00:00'
  },
  workCodes: [{
    _id: false,
    id: {
      type: String
    },
    name: {
      type: String
    },
    tree: {
      type: Array,
    },
    description: {
      type: String,
    },
    category: {
      type: String
    }
  }],
  campaign: {
    id: {
      type: Number,
      default: null
    },
    name: {
      type: String,
      default: null
    }
  },
  contact: {
    type: Object,
    default: null
  },
  created: {
    year: {
      type: String
    },
    month: {
      type: String
    },
    day: {
      type: String
    },
    hour: {
      type: String
    },
    minutes: {
      type: String
    }
  },
  status: {
    type: Boolean,
    default: true
  },
  reopenLogs: {
    status: {
      type: Boolean,
      default: false
    },
    details: [{
      _id: false,
      openBy: {
        type: String,
        required: true
      },
      closeBy: {
        type: String,
        default: null
      },
      openDtTime: {
        type: String,
        required: true
      },
      closeDtTime: {
        type: String,
        default: '0000-00-00 00:00:00'
      }
    }]
  },
  notes: {
    type: String,
    default: null
  },
  channel: {
    type: String,
    required: true
  },
  taskRouter: {
    type: Boolean,
    default: false
  },
  lastMessage: {
    type: Object,
    default: {}
  },
  feedback: [
    {
      _id: false,
      input: { type: String },
      value: { type: String },
      author: { type: String },
      type: { type: String },
      authorType: { type: String },
      appId: { type: String },
      appName: { type: String }
    }
  ],
  readBy: { type: Array, default: [] },
  extraPayload: {
    type: Object,
    default: {}
  },
  agent: {
    type: Object,
    default: {}
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true }
})

interactionSchema.plugin(mongoosePaginate);
interactionSchema.virtual('unread_messages', {
  ref: 'messages',
  localField: '_id',
  foreignField: 'interactionId',
  count: true
});
interactionSchema.virtual('unread_comments', {
  ref: 'comments',
  localField: '_id',
  foreignField: 'interactionId',
  count: true
});
interactionSchema.virtual('unread_emails', {
  ref: 'emails',
  localField: '_id',
  foreignField: 'interactionId',
  count: true
});

interactionSchema.index({ 'caller.name': 'text', 'caller.id': 'text', 'extension': 'text' });
interactionSchema.index({'abandoned.status':1});
interactionSchema.index({'bot.status':1});
interactionSchema.index({channel:1});
interactionSchema.index({channelQueue:1});
interactionSchema.index({direction:1});
interactionSchema.index({'participants.id':1,'participants.role':1});
interactionSchema.index({'queue.name':1});
interactionSchema.index({'shared.status':1});
interactionSchema.index({'transfer.status':1});
interactionSchema.index({'wrapUp.status':1});
interactionSchema.index({'wrapUp.status': 1, 'participants.id': 1});
interactionSchema.index({status:1});
interactionSchema.index({createdAt: -1})
interactionSchema.index({createdAt: 1})
interactionSchema.index({updatedAt: -1})
interactionSchema.index({updatedAt: 1})
interactionSchema.index({'contact.id': 1})

const Interaction = mongoose.model('interactions', interactionSchema);
module.exports = Interaction;
