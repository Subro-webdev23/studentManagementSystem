const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  gender: {
    type: String,
    required: true
  },
  department: {
    type: String,
    required: true
  },
  file: {
    type: String, // file path stored in database
    default: ""
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
})

const Student = mongoose.model('Student', studentSchema);

module.exports = Student;