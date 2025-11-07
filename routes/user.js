const express = require("express");
const router = express.Router();
const { User } = require("../models");



router.post("/new", async (req, res) => {
  try {
    console.log("POST /api/user/new body:", req.body);
    const user = req.body;
    if (!user.fullname || !user.email || !user.password) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    const created = await User.create(user);
    res.status(201).json({ message: "created", user: created });
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json({ message: "server error", error: error.message });
  }
});

// ✅ Get all users
router.get("/", async (req, res) => {
  try {
    const listOfUsers = await User.findAll();
    res.status(200).json(listOfUsers);
  } catch (error) {
    res.status(500).json({
      message: "An error occurred while retrieving user data",
      error: error.message,
    });
  }
});

// ✅ Update a user
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { fullname, address, email, password, contactnumber, role } = req.body;

    const updatedUser = await User.update(
      { fullname, address, email, password, contactnumber, role },
      { where: { id } }
    );

    res.status(200).json({
      message: "Successfully updated",
      data: updatedUser,
    });
  } catch (error) {
    res.status(500).json({
      message: "An error occurred when updating user record",
      error: error.message,
    });
  }
});

// ✅ Delete a user
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await User.destroy({ where: { id } });
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({
      message: "An error occurred while deleting user",
      error: error.message,
    });
  }
});

module.exports = router;
