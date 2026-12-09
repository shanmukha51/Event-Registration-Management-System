const express = require("express");

const router = express.Router();

const {
    addRegistration,
    getRegistrations,
    updateRegistration,
    deleteRegistration,
    getEventCounts
} = require("../controllers/registrationController");

// Add registration
router.post("/", addRegistration);

// Display and filter registrations
router.get("/", getRegistrations);

// Event-wise count
router.get("/counts", getEventCounts);

// Update registration
router.put("/:id", updateRegistration);

// Delete registration
router.delete("/:id", deleteRegistration);

module.exports = router;