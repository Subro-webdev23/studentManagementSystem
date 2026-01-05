
const Student = require('../Models/student');

const handleGetAllStudents = async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            success: true,
            message: 'Students fetched successfully',
            data: students
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch students',
            error: error.message
        });
    }
}

const handleGetStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Student fetched successfully',
            data: student
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch student',
            error: error.message
        });
    }
}

const handleCreateStudent = async (req, res) => {
    try {
        const studentData = { ...req.body };

        // If file is uploaded, add file path to student data
        if (req.file) {
            studentData.file = req.file.path;
        }

        const student = await Student.create(studentData);

        res.status(201).json({
            success: true,
            message: 'Student created successfully',
            data: student
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to create student',
            error: error.message
        });
    }
}

const handleUpdateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });

        res.status(200).json({
            success: true,
            message: 'Student updated successfully',
            data: student
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update student',
            error: error.message
        });
    }
}

const handleDeleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Student deleted successfully',
            data: student
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to delete student',
            error: error.message
        });
    }
}

module.exports = {
    handleGetAllStudents,
    handleGetStudent,
    handleCreateStudent,
    handleUpdateStudent,
    handleDeleteStudent
}