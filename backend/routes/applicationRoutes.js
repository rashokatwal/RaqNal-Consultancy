const express = require('express');
const upload = require("../middleware/upload.js");
const Application = require("../models/application.js");
const verifyToken = require("../middleware/verifyToken.js");
// const Application = require("../models/application.js");

const router = express.Router();

// POST application with files
router.post('/apply', upload, async (req, res) => {
  try {
    const files = req.files;
    const body = req.body;
    
    const application = await Application.findByIdAndUpdate(
      req.applicantId,
      {
        passportPhoto: files?.passportPhoto?.[0]?.path,
        passportCopy: files?.passportCopy?.[0]?.path,
        academicTranscripts: files?.academicTranscripts?.map(f => f.path),
        certificates: files?.certificates?.map(f => f.path),
        supportingDocs: files?.supportingDocs?.map(f => f.path)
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
    let { page = 1, limit = 10 } = req.query;

    // console.log(req);

    page = parseInt(page);
    limit = parseInt(limit);

    const skip = (page - 1) * limit;

    const applications = await Application.find({}, "_id fullName email preferredCountry status createdAt passportPhoto")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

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

module.exports = router;