const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { MONGO_URI, PORT } = require("./config");
const studentRoutes = require("C:\ORACLE devops\PROJECT\backend\Routes\studentRoutes.js");

const app = express();
app.use(cors());
app.use(express.json());

// Connect DB
mongoose.connect(MONGO_URI).then(() => console.log("MongoDB connected"));

// Routes
app.use("/api/students", studentRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
