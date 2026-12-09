const express = require("express");
const cors = require("cors");

require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Registration routes
const registrationRoutes = require("./routes/registrationRoutes");

app.use("/api/registrations", registrationRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("Event Registration Backend Running");
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});