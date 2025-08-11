const express = require("express");
const router = express.Router();
const User = require("../users/user.model");

// Save user to DB (Firebase login or manual login)
router.post("/", async (req, res) => {
  const { username, password, role } = req.body;

  try {
    let existingUser = await User.findOne({ username });
    if (!existingUser) {
      const newUser = new User({ username, password, role });
      await newUser.save();
    }
    res.status(200).json({ message: "User saved to MongoDB" });
  } catch (error) {
    console.error("Failed to save user", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
