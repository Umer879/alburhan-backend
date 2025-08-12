// routes/studentRoutes.js
const express = require('express');
const router = express.Router();
// const path = require('path');
const studentController = require('../controllers/studentController');

// Create student
router.post('/', studentController.createStudent);

// Get all students
router.get('/', studentController.getAllStudents);

// Get one student by ID
router.get('/:id', studentController.getStudentById);

// Update student
router.put('/:id', studentController.updateStudent);

// Delete student
router.delete('/:id', studentController.deleteStudent);



module.exports = router;
