const multer = require("multer");
const path = require("path");
const fs = require("fs");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    try {
      const applicantId = req.params.applicantId;
      if (!applicantId) {
        return cb(new Error('Applicant ID is required'));
      }

      const folderName = `${applicantId}_`;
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

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    if (!allowedTypes.includes(file.mimetype)) {
      return cb(new Error('Only JPEG, PNG and PDF files are allowed'));
    }
    cb(null, true);
  },
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit per file
  }
}).fields([
  { name: 'passportPhoto', maxCount: 1 },
  { name: 'passportCopy', maxCount: 1 },
  { name: 'academicTranscripts', maxCount: 10 },
  { name: 'certificates', maxCount: 10 },
  { name: 'supportingDocs', maxCount: 10 }
]);

module.exports = upload;