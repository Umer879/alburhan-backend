const mongoose = require('mongoose');

const campusSchema = new mongoose.Schema({
  campusName: { type: String, required: true },
  location: { type: String, required: true },
  established: { type: String, required: true },
    isDeleted: {
  type: Boolean,
  default: false,
},
});

module.exports = mongoose.model('Campus', campusSchema);
