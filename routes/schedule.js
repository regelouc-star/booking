const express = require("express");
const router = express.Router();

// Import model
const { Schedule } = require("../models");

// ====================== ROUTES ====================== //

// ➕ Add new schedule
router.post("/new", async (req, res) => {
  try {
    const scheduleData = req.body;
    await Schedule.create(scheduleData);

    res.status(200).send({
      message: "Successfully created new schedule",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occurred while creating a new schedule",
      error,
    });
  }
});

// 📋 Get all schedules
router.get("/", async (req, res) => {
  try {
    const listOfSchedules = await Schedule.findAll();
    res.status(200).json(listOfSchedules);
  } catch (error) {
    res.status(500).send({
      message: "An error occurred while retrieving schedules",
      error,
    });
  }
});

// ✏️ Update a schedule
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { title, date, time, description, location } = req.body;

    const updatedSchedule = await Schedule.update(
      {
        title,
        date,
        time,
        description,
        location,
      },
      { where: { id } }
    );

    res.status(200).send({
      message: "Successfully updated schedule",
      data: updatedSchedule,
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occurred while updating the schedule",
      error,
    });
  }
});

// 🗑️ Delete a schedule
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const deletedSchedule = await Schedule.destroy({
      where: { id },
    });

    res.status(200).send({
      message: "Successfully deleted schedule",
      deleted: deletedSchedule,
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occurred while deleting the schedule",
      error,
    });
  }
});

// Export router
module.exports = router;
