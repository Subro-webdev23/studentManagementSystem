
const express = require('express');
const router = express.Router();
const Student = require('../Models/student');
const upload = require('../Config/multer');
const { handleGetAllStudents, handleGetStudent, handleCreateStudent, handleUpdateStudent, handleDeleteStudent } = require('../Controllers/student');

// api/students
// All Students
router.get('/', handleGetAllStudents);

// Get Student
router.get('/:id', handleGetStudent);

// Create Student with file upload
router.post('/', upload.single('file'), handleCreateStudent);

// Delete Student
router.delete('/:id', handleDeleteStudent);

// Update Student
router.put('/:id', handleUpdateStudent);



module.exports = router;
