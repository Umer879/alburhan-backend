const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  message: {
    type: String,
    required: true,
  },
  senderRole: {
    type: String,
    enum: ['SuperAdmin', 'Admin'],
    default: 'SuperAdmin'
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  isDeleted: {
  type: Boolean,
  default: false,
},

});

module.exports = mongoose.model('Notification', notificationSchema);
