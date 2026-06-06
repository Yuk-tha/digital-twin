const mongoose = require('mongoose');

const markSchema = new mongoose.Schema({
  subject:    { type: String, required: true },
  marks:      { type: Number, required: true },
  grade:      { type: String },
  maxMarks:   { type: Number, default: 100 },
});

const semesterSchema = new mongoose.Schema({
  semesterNo:  { type: Number, required: true },
  attendance:  { type: Number, default: 0 },
  marks:       [markSchema],
});

const studentSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  registerNo:  { type: String, required: true, unique: true },
  department:  { type: String, required: true },
  semester:    { type: Number, required: true },
  email:       { type: String },
  gpa:         { type: Number, default: 0 },
  attendance:  { type: Number, default: 0 },
  behavior:    { type: Number, default: 0 },
  risk:        { type: String, enum: ['Low', 'Medium', 'High'], default: 'Low' },
  semesters:   [semesterSchema],
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);