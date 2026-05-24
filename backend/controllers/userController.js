const {
  insertData
} = require("../services/dbService");

exports.createUser =
  async (req, res) => {

    const user =
      await insertData(
        "users",
        {
          name: req.body.name,
          email: req.body.email
        }
      );

    if (!user) {
      return res.status(500).json({
        success: false,
        message:
          "Database error"
      });
    }

    res.json({
      success: true,
      user
    });

};