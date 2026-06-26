const Student = require("../models/Student");

const addStudent = async (req, res) => {
  try {
    const student = await Student.create(
      req.body
    );

    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getStudents = async (req, res) => {
  try {
    const students =
      await Student.find();

    res.json(students);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateAttendance = async (
  req,
  res
) => {
  try {
    const student =
      await Student.findByIdAndUpdate(
        req.params.id,
        {
          attendance:
            req.body.attendance,
        },
        { new: true }
      );

    res.json(student);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteStudent = async (
  req,
  res
) => {
  try {
    await Student.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message:
        "Student Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addStudent,
  getStudents,
  updateAttendance,
  deleteStudent,
};