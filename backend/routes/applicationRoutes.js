const express = require('express');
const upload = require("../middleware/upload.js");
const archiver = require('archiver');
const Application = require("../models/application.js");
const verifyToken = require("../middleware/verifyToken.js");
const User = require('../models/user.js');
const fs = require("fs");
const path = require('path');
const { requireAdmin, checkApplicationAccess } = require("../middleware/authorization.js");

const router = express.Router();

router.post('/create-application', async (req, res) => {
  try {
    const {
      fullName,
      dob,
      gender,
      email,
      phone,
      address,
      highestQualification,
      institution,
      yearOfPassing,
      preferredCountry,
      preferredCourse,
      intake
    } = req.body;

    // Check if application already exists with this email
    const existingApplication = await Application.findOne({ email });
    
    if (existingApplication) {
      return res.status(400).json({ 
        error: 'An application with this email already exists',
        applicantId: existingApplication._id // Return existing ID if needed
      });
    }

    // Create new application
    const newApplication = new Application({
      fullName,
      dob,
      gender,
      email,
      phone,
      address,
      highestQualification,
      institution,
      yearOfPassing,
      preferredCountry,
      preferredCourse,
      intake
    });
    
    const savedApplication = await newApplication.save();
    
    res.status(201).json({ 
      message: 'Application created successfully',
      applicantId: savedApplication._id.toString(),
      application: savedApplication
    });
  } catch (error) {
    console.error('Create application error:', error);
    res.status(400).json({ error: error.message });
  }
});

// Upload files with applicantId
router.post('/upload-docs/:applicantId', upload, async (req, res) => {
  try {
    const files = req.files;
    const applicantId = req.params.applicantId;

    // Verify files were uploaded
    if (!files || Object.keys(files).length === 0) {
      return res.status(400).json({ error: 'No files uploaded' });
    }

    // Verify application exists
    const application = await Application.findById(applicantId);
    if (!application) {
      // Clean up uploaded files if application not found
      if (files) {
        await cleanupUploadedFiles(files, applicantId);
      }
      return res.status(404).json({ error: 'Application not found' });
    }

    // Wait a bit for thumbnail processing to complete
    await new Promise(resolve => setTimeout(resolve, 500));

    // Build update object - store only filenames, not full paths
    const updateData = {
      updatedAt: new Date()
    };

    // Helper function to get just the filename from path
    const getFilename = (filePath) => filePath ? path.basename(filePath) : undefined;

    // Only update fields that actually have files
    if (files.passportPhoto) {
      updateData["files.passportPhoto"] = files.passportPhoto[0].filename;
      
      // Handle thumbnail - use filename only
      if (req.passportPhotoThumbnail) {
        updateData["files.passportPhotoThumbnail"] = getFilename(req.passportPhotoThumbnail);
      }
    }

    if (files.passportCopy) {
      updateData["files.passportCopy"] = files.passportCopy[0].filename;
    }

    if (files.academicTranscripts) {
      updateData["files.academicTranscripts"] = files.academicTranscripts.map(f => f.filename);
    }

    if (files.certificates) {
      updateData["files.certificates"] = files.certificates.map(f => f.filename);
    }

    if (files.supportingDocs) {
      updateData["files.supportingDocs"] = files.supportingDocs.map(f => f.filename);
    }

    // Update application with file paths
    const updatedApplication = await Application.findByIdAndUpdate(
      applicantId,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      message: 'Files uploaded successfully',
      application: updatedApplication,
      thumbnailGenerated: !!req.passportPhotoThumbnail
    });

  } catch (error) {
    console.error('Upload docs error:', error);
    
    // Clean up files on error
    if (req.files) {
      await cleanupUploadedFiles(req.files, req.params.applicantId);
    }
    
    res.status(400).json({ error: error.message });
  }
});

// Helper function to clean up uploaded files on error
async function cleanupUploadedFiles(files, applicantId) {
  try {
    const folderName = `${applicantId}_`;
    const uploadPath = path.join("uploads", "applicantDocs", folderName);

    for (const fieldName in files) {
      for (const file of files[fieldName]) {
        const filePath = path.join(uploadPath, file.filename);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
        
        // Also clean up thumbnail if it exists
        if (fieldName === 'passportPhoto') {
          const thumbPath = path.join(uploadPath, `thumb_${file.filename}`);
          if (fs.existsSync(thumbPath)) {
            fs.unlinkSync(thumbPath);
          }
        }
      }
    }
  } catch (cleanupError) {
    console.error('Error cleaning up files:', cleanupError);
  }
}

router.get('/applications/all', verifyToken, async (req, res) => {
  try {
    let { page, limit } = req.query;
    const user = req.user;

    page = parseInt(page);
    limit = parseInt(limit);

    const skip = (page - 1) * limit;

    const filter = user.role === "admin" ? {} : { assignedTo: user._id };

    const applications = await Application.find(
      filter,
      "_id fullName email preferredCountry status createdAt assignedTo files.passportPhotoThumbnail"
    )
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("assignedTo", "firstName lastName email");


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

router.get('/applications/assigned', verifyToken, requireAdmin, async (req, res) => {
  try {
    let { page, limit } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    const skip = (page - 1) * limit;

    const applications = await Application.find({assignedTo: { $ne: null }}, "_id fullName email preferredCountry status createdAt assignedTo files.passportPhotoThumbnail")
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

router.get('/applications', verifyToken, async (req, res) => {
  try {
    let { page, limit } = req.query;
    const id = req.params.id;

    page = parseInt(page);
    limit = parseInt(limit);

    const skip = (page - 1) * limit;

    const applications = await Application.find({assignedTo: id}, "_id fullName email preferredCountry status createdAt assignedTo files.passportPhotoThumbnail")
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

router.get('/application/:id', verifyToken, checkApplicationAccess, async (req, res) => {
  try {

    const application = await Application.findById(req.params.id);

    if (application?.assignedTo) {
      await application.populate("assignedTo", "firstName lastName email _id");
    }

    if (!application) return res.status(404).json({ error: "Application not found" });
    
    res.json(application);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
})


router.put("/application/:id/assign", verifyToken, requireAdmin, async (req, res) => {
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

router.get("/files/:id/:filename", verifyToken, checkApplicationAccess, async (req, res) => {
  try {
    // const user = req.user;
    // if (user.role !== "admin") {
    //   return res.status(403).json({ error: "Access denied" });
    // }

    const filePath = path.join(
      __dirname,
      "..",
      "uploads/applicantDocs",
      `${req.params.id}_`,
      req.params.filename
    );


    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: "File not found" });
    }

    res.sendFile(filePath);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get('/download-files-af/:id', verifyToken, checkApplicationAccess, async (req, res) => {
  const applicationId = req.params.id;
  
  try {
    const folderName = `${applicationId}_`;
    const dirPath = path.join(__dirname, "..", "uploads", "applicantDocs", folderName);

    // Check directory exists
    try {
      await fs.promises.access(dirPath);
    } catch {
      return res.status(404).json({ error: 'No files found' });
    }

    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', `attachment; filename="application_${applicationId}.zip"`);

    const archive = archiver('zip', { zlib: { level: 6 } });

    archive.on('error', (err) => {
      console.error('Archive error:', err);
      if (!res.headersSent) {
        res.status(500).json({ error: 'Archive creation failed' });
      }
    });

    archive.pipe(res);

    // Simple non-recursive approach first
    const items = await fs.promises.readdir(dirPath, { withFileTypes: true });
    
    for (const item of items) {
      if (item.isFile()) {
        archive.file(path.join(dirPath, item.name), { name: item.name });
      }
    }

    await archive.finalize();

  } catch (err) {
    console.error('Error:', err);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Server error' });
    }
  }
});


module.exports = router;