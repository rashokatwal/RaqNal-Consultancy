const multer = require("multer");
const path = require("path");
const fs = require("fs");
const sharp = require("sharp");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    try {
      const applicantId = req.params.applicantId;
      if (!applicantId) {
        return cb(new Error("Applicant ID is required"));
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
    try {
      const fileName = `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`;
      cb(null, fileName);

      // ✅ Generate thumbnail only for passportPhoto
      console.log(file.fieldname, file.mimetype);
      if (file.fieldname === "passportPhoto" && ["image/jpeg", "image/png"].includes(file.mimetype)) {
        const folderName = `${req.params.applicantId}_`;
        const uploadPath = path.join("uploads", "applicantDocs", folderName);
        const originalPath = path.join(uploadPath, fileName);
        const thumbFileName = `thumb_${fileName}`;
        const thumbPath = path.join(uploadPath, thumbFileName);

        // Wait until file is actually written by multer with better file checking
        setTimeout(() => {
          this.generateThumbnailWithRetry(originalPath, thumbPath, req)
            .then(() => {
              console.log(`✅ Thumbnail created: ${thumbPath}`);
              if (!req.passportPhotoThumbnail) req.passportPhotoThumbnail = thumbFileName;
            })
            .catch(err => {
              console.error("Thumbnail creation error:", err);
              // Don't fail the upload if thumbnail fails
            });
        }, 100); // Small delay to ensure file is written
      }
    } catch (err) {
      cb(err);
    }
  },
});

// Add thumbnail generation with retry logic
storage.generateThumbnailWithRetry = async function(originalPath, thumbPath, req, maxAttempts = 5) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      // Check if file exists before processing
      await fs.promises.access(originalPath);
      
      await sharp(originalPath)
        .resize(150, 150, { fit: "cover" })
        .toFile(thumbPath);
      
      return thumbPath;
    } catch (error) {
      if (attempt === maxAttempts) {
        throw new Error(`Failed to create thumbnail after ${maxAttempts} attempts: ${error.message}`);
      }
      
      // Wait before retrying (exponential backoff)
      const delay = Math.min(100 * Math.pow(2, attempt), 1000);
      await new Promise(resolve => setTimeout(resolve, delay));
      console.log(`Retry attempt ${attempt} for thumbnail creation...`);
    }
  }
};

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
    if (!allowedTypes.includes(file.mimetype)) {
      return cb(new Error("Only JPEG, PNG and PDF files are allowed"));
    }
    cb(null, true);
  },
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit per file
  },
}).fields([
  { name: "passportPhoto", maxCount: 1 },
  { name: "passportCopy", maxCount: 1 },
  { name: "academicTranscripts", maxCount: 10 },
  { name: "certificates", maxCount: 10 },
  { name: "supportingDocs", maxCount: 10 },
]);

module.exports = upload;