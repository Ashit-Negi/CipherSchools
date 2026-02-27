const table = require("../config/db");

const executeQuery = async (req, res) => {
  try {
    const { query } = req.body;

    if (!query) {
      return res.send({
        success: false,
        message: "Query is required",
      });
    }

    const result = await table.query(query);
    return res.send({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    return res.send({
      success: false,
      message: error.message,
    });
  }
};
module.exports = { executeQuery };
