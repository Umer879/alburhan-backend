const Student = require('../models/studentModel');

// ➕ Add new student
exports.createStudent = async (req, res) => {
  try {
    const { name, phone, program } = req.body;
    const newStudent = new Student({ name, phone, program });
    const savedStudent = await newStudent.save();

    res.status(201).json(savedStudent);
  } catch (err) {
    res.status(500).json({ message: 'Error adding student', error: err });
  }
};

// 📋 Get all students (non-deleted only)
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find({ isDeleted: false }).populate('program');
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching students', error: err });
  }
};

// 📄 Get student by ID (if not deleted)
exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findOne({ _id: req.params.id, isDeleted: false }).populate('program');
    if (!student) return res.status(404).json({ message: 'Student not found' });

    res.status(200).json(student);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching student', error: err });
  }
};

// ✏️ Update student (only if not deleted)
exports.updateStudent = async (req, res) => {
  try {
    const { name, phone, program } = req.body;

    const updatedStudent = await Student.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { name, phone, program },
      { new: true }
    );

    if (!updatedStudent) return res.status(404).json({ message: 'Student not found or deleted' });

    res.status(200).json(updatedStudent);
  } catch (err) {
    res.status(500).json({ message: 'Error updating student', error: err });
  }
};

// ❌ Soft delete student
exports.deleteStudent = async (req, res) => {
  try {
    const deletedStudent = await Student.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );

    if (!deletedStudent) return res.status(404).json({ message: 'Student not found or already deleted' });

    res.status(200).json({ message: 'Student soft deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting student', error: err });
  }
};
