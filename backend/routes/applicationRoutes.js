const express = require('express');
const upload = require("../middleware/upload.js");
const Application = require("../models/application.js");;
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

module.exports = router;