const express = require("express");

const router = express.Router();

const {
  addStudent,
  getStudents,
  updateAttendance,
  deleteStudent,
} = require(
  "../controllers/studentController"
);

router.post("/", addStudent);

router.get("/", getStudents);

router.put(
  "/:id",
  updateAttendance
);

router.delete(
  "/:id",
  deleteStudent
);

module.exports = router;