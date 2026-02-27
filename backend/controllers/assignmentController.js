const Assignment = require("../models/Assignment");

const getAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find();

    return res.send({
      success: true,
      data: assignments,
    });
  } catch (error) {
    return res.send({
      success: false,
      message: error.message,
    });
  }
};

const createAssignment = async (req, res) => {
  try {
    const { title, description, difficulty, question } = req.body;

    const newAssignment = new Assignment({
      title,
      description,
      difficulty,
      question,
    });

    await newAssignment.save();

    return res.send({
      success: true,
      message: "Assignment created",
      data: newAssignment,
    });
  } catch (error) {
    return res.send({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { getAssignments, createAssignment };
