const mongoose = require('mongoose');

const detailsSchema = new mongoose.Schema({
  status: {
    type: String,
    required: true,
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
    required: true,
  },
  batch: {
    type: String,
    required: true,
  },
    isDeleted: {
  type: Boolean,
  default: false,
},
}, { timestamps: true });

module.exports = mongoose.model('Detail', detailsSchema);
