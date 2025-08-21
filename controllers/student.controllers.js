const Student = require("../models/student.models");

const createStudent = async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      let err = new Error("Invalid Payload");
      err.statusCode = 400;
      throw err;
    }
    const result = await Student.create({
      name: name,
      email: email,
    });
    res.status(200).json({ error: false, data: result });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: true, data: err.message });
  }
};

const getStudent = async (req, res) => {
  try {
    const result = await Student.findAll();
    res.status(200).json({ error: false, data: result });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: true, data: err.message });
  }
};

const getStudentById = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const result = await Student.findByPk(id);
    if (result === null) {
      res.status(404).json({ error: true, data: "Data not found" });
    }
    res.status(200).json({ error: false, data: result });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: true, data: err.message });
  }
};

const updateStudent = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, email } = req.body;
    if (!name && !email) {
      let err = new Error("Invalid Payload");
      err.statusCode = 400;
      throw err;
    }
    const student = await Student.findByPk(id);
    if (!student) {
      res.status(404).json({ error: true, data: "Data not found" });
    }
    if (name) student.name = name;
    if (email) student.email = email;
    const updated_result = await student.save();
    res.status(200).json({ error: false, data: updated_result });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: true, data: err.message });
  }
};

const deleteStudent = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const student = await Student.findByPk(id);
    if (!student) {
      res.status(404).json({ error: true, data: "Data not found" });
    }
    const updated_result = await student.destroy(id);
    res.status(200).json({ error: false, data: updated_result });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: true, data: err.message });
  }
};

module.exports = {
  createStudent,
  getStudent,
  getStudentById,
  updateStudent,
  deleteStudent,
};
