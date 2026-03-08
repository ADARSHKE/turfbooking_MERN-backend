const express = require("express");
const path = require("path");
const multer = require("multer");
const Turf = require("../models/Turf");
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

const router = express.Router();

// multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

// GET all turfs - public
router.get("/", async (req, res) => {
  try {
    const turfs = await Turf.find().sort({ createdAt: -1 });
    res.json(turfs);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET single turf - public
router.get("/:id", async (req, res) => {
  try {
    const turf = await Turf.findById(req.params.id);

    if (!turf) {
      return res.status(404).json({ message: "Turf not found" });
    }

    res.json(turf);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// ADD turf - admin only
router.post("/", auth, admin, upload.single("image"), async (req, res) => {
  try {
    const { name, location, pricePerHour, description } = req.body;

    if (!name || !location || !pricePerHour || !req.file) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }

    const image = `http://localhost:5000/uploads/${req.file.filename}`;

    const turf = await Turf.create({
      name,
      location,
      pricePerHour,
      image,
      description,
    });

    res.status(201).json(turf);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

// UPDATE turf - admin only
router.put("/:id", auth, admin, upload.single("image"), async (req, res) => {
  try {
    const { name, location, pricePerHour, description } = req.body;

    const turf = await Turf.findById(req.params.id);

    if (!turf) {
      return res.status(404).json({ message: "Turf not found" });
    }

    turf.name = name;
    turf.location = location;
    turf.pricePerHour = pricePerHour;
    turf.description = description;

    if (req.file) {
      turf.image = `http://localhost:5000/uploads/${req.file.filename}`;
    }

    await turf.save();

    res.json(turf);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE turf - admin only
router.delete("/:id", auth, admin, async (req, res) => {
  try {
    const turf = await Turf.findById(req.params.id);

    if (!turf) {
      return res.status(404).json({ message: "Turf not found" });
    }

    await turf.deleteOne();

    res.json({ message: "Turf deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;