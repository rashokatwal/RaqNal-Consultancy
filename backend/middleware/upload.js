const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Application = require("../models/application.js");

const storage = multer.diskStorage({
  destination: async function (req, file, cb) {
    try {
      if (!req.applicantId) {
        const newApplication = new Application({
          fullName: req.body.fullName,
          dob: req.body.dob,
          gender: req.body.gender,
          email: req.body.email,
          phone: req.body.phone,
          address: req.body.address,
          highestQualification: req.body.highestQualification,
          institution: req.body.institution,
          yearOfPassing: req.body.yearOfPassing,
          preferredCountry: req.body.preferredCountry,
          preferredCourse: req.body.preferredCourse,
          intake: req.body.intake
        });
        const savedApplication = await newApplication.save();
        req.applicantId = savedApplication._id.toString();
      }

      const folderName = `${req.applicantId}_${req.body.fullName?.replace(/\s+/g, "_")}`;
      const uploadPath = path.join("uploads", "applicantDocs", folderName);
      fs.mkdirSync(uploadPath, { recursive: true });
      cb(null, uploadPath);
    } catch (err) {
      cb(err);
    }
  },
  filename: function (req, file, cb) {
    cb(null, `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`);
  }
});

// Define the specific files to accept
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    if (!allowedTypes.includes(file.mimetype)) {
      return cb(new Error('Only JPEG, PNG, and PDF files are allowed'));
    }
    cb(null, true);
  }
}).fields([
  { name: 'passportPhoto', maxCount: 1 },
  { name: 'passportCopy', maxCount: 1 },
  { name: 'academicTranscripts', maxCount: 10 },
  { name: 'certificates', maxCount: 10 },
  { name: 'supportingDocs', maxCount: 10 }
]);

module.exports = upload;