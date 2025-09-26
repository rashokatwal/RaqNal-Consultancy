const mongoose = require('mongoose');
// const bcrypt = require('bcryptjs');

// fullName: "",
//     dob: "",
//     gender: "",
//     email: "",
//     phone: "",
//     address: "",
//     highestQualification: "",
//     institution: "",
//     yearOfPassing: "",
//     preferredCountry: "",
//     preferredCourse: "",
//     intake: "",
//     passportPhoto: null,
//     passportCopy: null,
//     academicTranscripts: [],
//     certificates: [],
//     supportingDocs: []

const applicationSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  dob: { type: Date, required: true },
  gender: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true, unique: true },
  address: { type: String, required: true },
  highestQualification: { type: String, required: true },
  institution: { type: String, required: true },
  yearOfPassing: { type: String, required: true },
  preferredCountry: { type: String, required: true },
  preferredCourse: { type: String, required: true },
  intake: { type: String, required: true },
  files: {
    passportPhoto: { type: String, default: null },
    passportPhotoThumbnail: { type: String, default: null },
    passportCopy: { type: String, default: null },
    academicTranscripts: [{ type: String }],
    certificates: [{ type: String }],
    supportingDocs: [{ type: String }],
  },
  status: { type: String, default: "pending" },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null
  }
}, {timestamps: true});

// applicationSchema.pre('save', async function(next) {
//   if (!this.isModified('password')) return next();
//   const salt = await bcrypt.genSalt(10);
//   this.password = await bcrypt.hash(this.password, salt);
//   next();
// });

module.exports = mongoose.model('Application', applicationSchema, 'applications');