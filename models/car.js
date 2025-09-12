const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  isReadyToDrive: {
    type: Boolean,
    default: false,
  },
  year: {
    type: Number,
  }
});

const Car = mongoose.model('Car', carSchema);
module.exports = Car;
