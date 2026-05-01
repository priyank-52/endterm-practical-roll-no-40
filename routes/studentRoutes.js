const express = require("express");
const router = express.Router();
const {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
} = require("../controllers/studentController");

const validate = require("../middleware/validate");

router.get("/", getStudents);
router.get("/:id", getStudentById);
router.post("/", validate, createStudent);
router.put("/:id", validate, updateStudent);
router.delete("/:id", deleteStudent);

module.exports = router;