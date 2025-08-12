const mongoose = require('mongoose');

const programSchema = new mongoose.Schema({
 
  title: {
    type: String,
    required: true,
  },
  des: {
    type: String,
    required: true,
  },
  startDate: {
    type: String,
    required: true,
  },
    isDeleted: {
  type: Boolean,
  default: false,
},
  image: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Program', programSchema);
