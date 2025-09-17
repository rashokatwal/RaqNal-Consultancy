const express = require('express');
const upload = require("../middleware/upload.js");
const Application = require("../models/application.js");
const verifyToken = require("../middleware/verifyToken.js");
const User = require('../models/user.js');
const fs = require("fs");
const path = require('path');

const router = express.Router();

// POST application with files
router.post('/apply', upload, async (req, res) => {
  try {
    const files = req.files;
    const body = req.body;
    
    const application = await Application.findByIdAndUpdate(
      req.applicantId,
      {
        $set: {
          "files.passportPhoto": files?.passportPhoto?.[0]?.filename,
          "files.passportCopy": files?.passportCopy?.[0]?.filename,
          "files.academicTranscripts": files?.academicTranscripts?.map(f => f.filename),
          "files.certificates": files?.certificates?.map(f => f.filename),
          "files.supportingDocs": files?.supportingDocs?.map(f => f.filename)
        }
      },
      { new: true }
    );

    
    res.status(200).json(application);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/applications/all', verifyToken, async (req, res) => {
  try {
    let { page, limit } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    const skip = (page - 1) * limit;

    const applications = await Application.find({}, "_id fullName email preferredCountry status createdAt assignedTo files.passportPhoto")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("assignedTo", "firstName lastName email")
      ;

    const total = await Application.countDocuments();

    res.json({
      applications,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
})

router.get('/application/:id', verifyToken, async (req, res) => {
  try {

    const application = await Application.findById(
      req.params.id
    );

    if (!application) return res.status(404).json({ error: "Application not found" });
    
    res.json(application);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
})


router.put("/application/:id/assign", async (req, res) => {
  try {
    const { agentId } = req.body;
    const updatedApp = await Application.findByIdAndUpdate(
      req.params.id,
      { assignedTo: agentId },
      { new: true }
    ).populate("assignedTo", "firstName lastName email");

    res.json(updatedApp);
  } catch (err) {
    res.status(500).json({ error: "Failed to assign agent" });
  }
});

router.get("/files/:applicationId/:filename", verifyToken, async (req, res) => {
  try {
    // const user = req.user;
    // if (user.role !== "admin") {
    //   return res.status(403).json({ error: "Access denied" });
    // }

    const filePath = path.join(
      __dirname,
      "..",
      "uploads/applicantDocs",
      `${req.params.applicationId}_`,
      req.params.filename
    );
    // console.log(filePath);


    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: "File not found" });
    }

    res.sendFile(filePath);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
});


module.exports = router;