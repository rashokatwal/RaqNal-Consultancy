import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faCalendar, faVenusMars, faEnvelope, faPhone, faMapMarkerAlt, faGraduationCap, faUniversity, faCalendarCheck, faGlobe, faBook, faClock, faCheckCircle, faImage, faPassport, faFile, faCertificate, faFolderOpen, faFileAlt } from '@fortawesome/free-solid-svg-icons';
import { AnimatePresence, motion } from "framer-motion";
import coverImage from '../../assets/coverImage.png'; // Add your cover image path here
import PageWrapper from "../../comoponents/PageWrapper";

const InputField = ({ icon, label, ...props }) => (
  <div>
    <p className="mb-1 text-xs font-medium">{label}</p>
    <div className="relative">
      <FontAwesomeIcon icon={icon} className="absolute text-gray-400 transform -translate-y-1/2 left-3 top-1/2" />
      <input {...props} className="w-full pl-10 px-5 py-2 border-2 border-gray-300 rounded-md focus:border-(--secondary-color) duration-200" />
    </div>
  </div>
);

const TextAreaField = ({ icon, label, ...props }) => (
  <div>
    <p className="mb-1 text-xs font-medium">{label}</p>
    <div className="relative">
      <FontAwesomeIcon icon={icon} className="absolute text-gray-400 left-3 top-4" />
      <textarea {...props} className="w-full h-30 pl-10 px-5 py-2 border-2 border-gray-300 rounded-md focus:border-(--secondary-color) duration-200 resize-none" />
    </div>
  </div>
);

const ApplicantForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    dob: "",
    gender: "",
    email: "",
    phone: "",
    address: "",
    highestQualification: "",
    institution: "",
    yearOfPassing: "",
    preferredCountry: "",
    preferredCourse: "",
    intake: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(`Field changed: ${name} = ${value}`);
    setFormData({ ...formData, [name]: value });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Data:", formData);
    alert("Form submitted successfully!");
  };

  const stepVariants = {
    initial: { opacity: 0, x: 100 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -100 }
  };

  const steps = ["Personal Info", "Contact Details", "Academics", "Preferences", "Documents"];

  return (
    <PageWrapper>
      <div className="max-w-3xl p-6 mx-auto my-10 bg-white rounded-md sm:shadow-md">
        <img src={coverImage} alt="Study Abroad" className="object-cover w-full h-48 mb-6 rounded-md" />

        {/* Step Progress Bar */}
        <div className="flex items-center justify-between mb-8">
          {steps.map((label, index) => {
            const current = index + 1;
            const isActive = step === current;
            const isCompleted = step > current;
            return (
              <div key={label} className="relative flex flex-col flex-1 text-center">
                <div className={`mx-auto h-8 w-8 flex items-center justify-center rounded-full border-2 text-sm font-semibold z-10 ${
                  isActive ? 'bg-(--secondary-color) text-white border-(--secondary-color)' : isCompleted ? 'bg-(--primary-color) text-white border-(--primary-color)' : 'text-gray-400 border-gray-300 bg-white'
                }`}>
                  {isCompleted ? <FontAwesomeIcon icon={faCheckCircle} /> : current}
                </div>
                <p className={`mt-2 text-xs font-medium ${isActive ? 'text-(--secondary-color)' : 'text-gray-400'}`}>{label}</p>
                {index < steps.length - 1 && (
                  <div className={`absolute top-4 left-1/2 right-0 h-0.5 ${step > current ? 'bg-(--primary-color)' : 'bg-gray-300'} z-0`} style={{ width: '100%' }} />
                )}
              </div>
            );
          })}
        </div>

        <form onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                variants={stepVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-5"
              >
                <h2 className="text-2xl font-bold mb-6 text-(--secondary-color)">Personal Information</h2>
                <InputField icon={faUser} type="text" name="fullName" label={"Full Name"} placeholder="Full Name" value={formData.fullName} onChange={handleChange} required />
                <InputField icon={faCalendar} type="date" name="dob" label={"Date of Birth"} value={formData.dob} onChange={handleChange} required />
                <p className="mb-1 text-xs font-medium">Gender</p>
                <div className="relative">
                  <FontAwesomeIcon icon={faVenusMars} className="absolute text-gray-400 transform -translate-y-1/2 left-3 top-1/2" />
                  <select name="gender" value={formData.gender} onChange={handleChange} className="w-full pl-10 p-3 px-5 py-2 border-2 border-gray-300 rounded-md focus:border-(--secondary-color) duration-200" required>
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                variants={stepVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-5"
              >
                <h2 className="text-2xl font-bold mb-6 text-(--secondary-color)">Contact Details</h2>
                <InputField icon={faEnvelope} type="email" name="email" label={"Email"} placeholder="Email" value={formData.email} onChange={handleChange} required />
                <InputField icon={faPhone} type="text" name="phone" label="Phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
                <TextAreaField icon={faMapMarkerAlt} name="address" label="Address" placeholder="Address" value={formData.address} onChange={handleChange} required />
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                variants={stepVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-5"
              >
                <h2 className="text-2xl font-bold mb-6 text-(--secondary-color)">Academic Background</h2>
                <InputField icon={faGraduationCap} type="text" name="highestQualification" label={"Highest Qualification"} placeholder="Highest Qualification" value={formData.highestQualification} onChange={handleChange} required />
                <InputField icon={faUniversity} type="text" name="institution" label={"Institution Name"} placeholder="Institution Name" value={formData.institution} onChange={handleChange} required />
                <InputField icon={faCalendarCheck} type="text" name="yearOfPassing" label={"Year of Passing"} placeholder="Year of Passing" value={formData.yearOfPassing} onChange={handleChange} required />
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                variants={stepVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-5"
              >
                <h2 className="text-2xl font-bold mb-6 text-(--secondary-color)">Course Preferences</h2>
                <InputField icon={faGlobe} type="text" name="preferredCountry" label={"Preferred Country"} placeholder="Preferred Country" value={formData.preferredCountry} onChange={handleChange} required />
                <InputField icon={faBook} type="text" name="preferredCourse" label={"Preferred Course"} placeholder="Preferred Course" value={formData.preferredCourse} onChange={handleChange} required />
                <InputField icon={faClock} type="text" name="intake" label={"Intake"} placeholder="Intake Month/Year" value={formData.intake} onChange={handleChange} required />
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="step5"
                variants={stepVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-5"
              >
                <h2 className="text-2xl font-bold mb-6 text-(--secondary-color)">Upload Required Documents</h2>

                {/* Passport Sized Photo */}
                <InputField
                  icon={faImage}
                  type="file"
                  name="passportPhoto"
                  label="Passport Sized Photo"
                  onChange={handleChange}
                  accept="image/png, image/jpeg"
                  required
                />

                {/* Scanned Passport Copy */}
                <InputField
                  icon={faPassport}
                  type="file"
                  name="passportCopy"
                  label="Scanned Passport Copy"
                  onChange={handleChange}
                  accept="image/png, image/jpeg, .pdf"
                  required
                />

                {/* Academic Transcripts */}
                <InputField
                  icon={faFileAlt}
                  type="file"
                  name="academicTranscripts"
                  label="Academic Transcripts"
                  onChange={handleChange}
                  accept="image/png, image/jpeg, .pdf"
                  multiple
                  required
                />

                {/* Certificates */}
                <InputField
                  icon={faCertificate}
                  type="file"
                  name="certificates"
                  label="Certificates"
                  onChange={handleChange}
                  accept="image/png, image/jpeg, .pdf"
                  multiple
                  required
                />

                {/* Other Supporting Documents */}
                <InputField
                  icon={faFolderOpen}
                  type="file"
                  name="supportingDocs"
                  label="Other Supporting Documents"
                  onChange={handleChange}
                  accept="image/png, image/jpeg, .pdf"
                  multiple
                />
              </motion.div>
            )}

          </AnimatePresence>

          <div className="flex justify-between mt-8">
            {step > 1 && (
              <button type="button" onClick={prevStep} className="px-4 py-2 text-(--primary-color) font-bold cursor-pointer">
                <FontAwesomeIcon icon="fa-solid fa-arrow-left" className="mr-2" /> Back
              </button>
            )}
            {step < 5 ? (
              <button type="button" onClick={nextStep} className="ml-auto px-4 py-2 bg-(--primary-color) text-white font-medium rounded hover:opacity-90 duration-200 cursor-pointer">
                Next <FontAwesomeIcon icon="fa-solid fa-arrow-right" className="ml-2" />
              </button>
            ) : (
              <button type="submit" className="ml-auto px-4 py-2 bg-(--primary-color) text-white rounded hover:opacity-90 cursor-pointer">
                Submit <FontAwesomeIcon icon="fa-solid fa-paper-plane" className="ml-2" />
              </button>
            )}
          </div>
        </form>
      </div>
    </PageWrapper>
  );
};

export default ApplicantForm;
