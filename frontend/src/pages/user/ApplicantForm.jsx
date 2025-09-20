import React, { useRef, useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faCalendar, faVenusMars, faEnvelope, faPhone, faMapMarkerAlt, faGraduationCap, faUniversity, faCalendarCheck, faGlobe, faBook, faClock, faCheckCircle, faImage, faPassport, faFile, faCertificate, faFolderOpen, faFileAlt, faFolder, faCheck, faXmark } from '@fortawesome/free-solid-svg-icons';
import { AnimatePresence, motion } from "framer-motion";
import coverImage from '../../assets/coverImage.png';
import PageWrapper from "../../comoponents/PageWrapper";
import guestRequestHandler from "../../helpers/guestRequestHandler";
import toast from "react-hot-toast";
import { useNavigation } from "../../contexts/NavigationContext";

const InputField = ({ icon, label, name, errors, touched, ...props }) => (
  <div>
    <p className="mb-1 text-xs font-medium">{label}{props.required ? <span className="text-sm text-(--error-color)">*</span> : ""}</p>
    <div className="relative">
      <FontAwesomeIcon 
        icon={icon} 
        className={`absolute transform -translate-y-1/2 left-3 top-1/2 ${
          errors?.[name] ? 'text-(--error-color) -translate-y-4' : 'text-gray-400'
        }`} 
      />
      <input 
        name={name}
        className={`w-full pl-10 px-5 py-2 border-2 rounded-md focus:border-(--secondary-color) duration-200 ${
          errors?.[name] ? 'border-(--error-color)' : 'border-gray-300'
        }`}
        {...props}
      />
      {touched?.[name] && errors?.[name] && (
        <p className="mt-1 text-xs text-(--error-color)">{errors[name]}</p>
      )}
    </div>
  </div>
);

const TextAreaField = ({ icon, label, name, errors, touched, ...props }) => (
  <div>
    <p className="mb-1 text-xs font-medium">{label}{props.required ? <span className="text-sm text-(--error-color)">*</span> : null}</p>
    <div className="relative">
      <FontAwesomeIcon 
        icon={icon} 
        className={`absolute left-3 top-4 ${
          errors?.[name] ? 'text-(--error-color)' : 'text-gray-400'
        }`} 
      />
      <textarea 
        name={name}
        className={`w-full h-30 pl-10 px-5 py-2 border-2 rounded-md focus:border-(--secondary-color) duration-200 resize-none ${
          errors?.[name] ? 'border-(--error-color)' : 'border-gray-300'
        }`}
        {...props}
      />
      {touched?.[name] && errors?.[name] && (
        <p className="mt-1 text-xs text-(--error-color)">{errors[name]}</p>
      )}
    </div>
  </div>
);

const FilePreview = ({ file, onRemove }) => {
  if (!file) return null;

  return (
    <div className="flex items-center justify-between gap-3 p-2 mt-2 ml-0 bg-(--accent-color) rounded">
      <div className="flex items-center">
        <FontAwesomeIcon icon={faFile} className="mr-2 text-gray-500" />
        <span className="max-w-xs text-sm truncate">{file.name}</span>
      </div>
      <button 
        type="button" 
        onClick={onRemove}
        className="text-red-500 cursor-pointer hover:text-red-700"
      >
        <FontAwesomeIcon icon="fa-solid fa-times" />
      </button>
    </div>
  );
};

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
    intake: "",
    passportPhoto: null,
    passportCopy: null,
    academicTranscripts: [],
    certificates: [],
    supportingDocs: []
  });
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const { navigate } = useNavigation();
  // const [isSubmitting, setIsSubmitting] = useState(false);
  
  const FileUploadField = ({ name, label, multiple, required, accept, icon }) => {
    const fileInputRef = useRef(null);

    return (
      <div className="mb-6">
        <p className="mb-1 text-xs font-medium">{label}{required ? <span className="text-sm text-(--error-color)">*</span> : ""}</p>
        
        <input
          type="file"
          name={name}
          ref={fileInputRef}
          multiple={multiple ? true : false}
          onChange={handleChange}
          accept={accept}
          className="hidden"
        />
        
        <button
          type="button"
          onClick={() => fileInputRef.current.click()}
          className="w-full px-4 py-2 text-sm text-left border-2 border-gray-300 rounded-md cursor-pointer"
        >
          <FontAwesomeIcon 
            icon={icon} 
            className={`mr-3 text-md text-gray-400`} 
          />{multiple ? "Choose Files" : "Choose File"}
        </button>

        {/* File previews */}
        <div className="mt-2 space-y-2">
          {multiple ? (
            formData[name]?.map((file, index) => (
              <FilePreview 
                key={index}
                file={file}
                onRemove={() => handleRemoveFile(name, index)}
              />
            ))
          ) : (
            formData[name] && (
              <FilePreview
                file={formData[name]}
                onRemove={() => handleRemoveFile(name)}
              />
            )
          )}
        </div>
      </div>
    );
  };

  const validateField = (name, value) => {
    let error = '';
    if (!value) {
      error = 'This field is required';
    }
    // Add more specific validations if needed
    return error;
  };

  const validateStep = (step) => {
    const newErrors = {};
    let isValid = true;

    switch(step) {
      case 1:
        ['fullName', 'dob', 'gender'].forEach(field => {
          newErrors[field] = validateField(field, formData[field]);
          if (newErrors[field]) isValid = false;
        });
        break;
      case 2:
        ['email', 'phone', 'address'].forEach(field => {
          newErrors[field] = validateField(field, formData[field]);
          if (newErrors[field]) isValid = false;
        });
        break;
      case 3:
        ['highestQualification', 'institution', 'yearOfPassing'].forEach(field => {
          newErrors[field] = validateField(field, formData[field]);
          if (newErrors[field]) isValid = false;
        });
        break;
      case 4:
        ['preferredCountry', 'preferredCourse', 'intake'].forEach(field => {
          newErrors[field] = validateField(field, formData[field]);
          if (newErrors[field]) isValid = false;
        });
        break;
      case 5:
        if (!formData.passportPhoto) {
          newErrors.passportPhoto = 'Passport photo is required';
          isValid = false;
        }
        if (!formData.passportCopy) {
          newErrors.passportCopy = 'Passport copy is required';
          isValid = false;
        }
        if (formData.academicTranscripts.length === 0) {
          newErrors.academicTranscripts = 'At least one transcript is required';
          isValid = false;
        }
        break;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e) => {
    const { name, type, files, value } = e.target;
    const MAX_FILE_SIZE = 5 * 1024 * 1024;

    if (type === "file") {
      const resetInput = () => {
        e.target.value = '';
      };

      if (e.target.multiple) {
        const validFiles = Array.from(files).filter(file => 
          file.size <= MAX_FILE_SIZE && 
          ['image/jpeg', 'image/png', 'application/pdf'].includes(file.type)
        );
        
        if (validFiles.length !== files.length) {
          toast("Only files under 5MB are allowed");
        }
        
        setFormData(prev => ({
          ...prev,
          [name]: [...(prev[name] || []), ...validFiles]
        }));
      } else {
        if (files[0]?.size > MAX_FILE_SIZE) {
          toast("File is too large (max 5MB)");
          resetInput();
          handleRemoveFile(name);
          return;
        }
        setFormData(prev => ({ ...prev, [name]: files[0] || null }));
      }
    } else {
      // Handle non-file inputs
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleRemoveFile = (fieldName, index = null) => {
    // Get the file input element
    const fileInput = document.querySelector(`input[name="${fieldName}"]`);
    
    // Reset the input value
    if (fileInput) {
      fileInput.value = '';
    }

    // Update form state
    setFormData(prev => {
      if (index !== null) {
        // For array fields (multiple files)
        const updatedFiles = [...prev[fieldName]];
        updatedFiles.splice(index, 1);
        return { ...prev, [fieldName]: updatedFiles };
      } else {
        // For single file fields
        return { ...prev, [fieldName]: null };
      }
    });
  };

  const nextStep = (e) => {
    if (e) {
      e.preventDefault(); // Prevent form submission
    }
    
    if (validateStep(step)) {
      setStep(step + 1);
    } else {
      // Mark all fields in current step as touched
      const newTouched = {...touched};
      switch(step) {
        case 1: ['fullName', 'dob', 'gender'].forEach(f => newTouched[f] = true); break;
        case 2: ['email', 'phone', 'address'].forEach(f => newTouched[f] = true); break;
        case 3: ['highestQualification', 'institution', 'yearOfPassing'].forEach(f => newTouched[f] = true); break;
        case 4: ['preferredCountry', 'preferredCourse', 'intake'].forEach(f => newTouched[f] = true); break;
      }
      setTouched(newTouched);
    }
  };
  
  const prevStep = () => {setStep(step - 1)};

  const [submissionStatus, setSubmissionStatus] = useState({
    isSubmitting: false,
    step: '', // 'creating', 'uploading', 'success', 'error'
    message: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate all steps
    let allValid = true;
    for (let i = 1; i <= steps.length; i++) {
      if (!validateStep(i)) allValid = false;
    }
    if (!allValid) return toast('Please fill all required fields');

    try {
      setSubmissionStatus({
        isSubmitting: true,
        step: 'creating',
        message: 'Creating your application...'
      });

      // Step 1: Create application first (without files)
      const applicationData = {
        fullName: formData.fullName,
        dob: formData.dob,
        gender: formData.gender,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        highestQualification: formData.highestQualification,
        institution: formData.institution,
        yearOfPassing: formData.yearOfPassing,
        preferredCountry: formData.preferredCountry,
        preferredCourse: formData.preferredCourse,
        intake: formData.intake
      };

      // Create application
      const applicationResponse = await guestRequestHandler.post(
        '/create-application', 
        applicationData
      );

      const applicantId = applicationResponse.data.applicantId;
      
      setSubmissionStatus({
        isSubmitting: true,
        step: 'uploading',
        message: 'Uploading your documents...'
      });

      // Step 2: Upload files separately
      const fileData = new FormData();
      
      // Append files
      if (formData.passportPhoto) fileData.append('passportPhoto', formData.passportPhoto);
      if (formData.passportCopy) fileData.append('passportCopy', formData.passportCopy);
      
      // Append arrays of files
      formData.academicTranscripts.forEach(file => 
        file && fileData.append('academicTranscripts', file));
      formData.certificates.forEach(file => 
        file && fileData.append('certificates', file));
      formData.supportingDocs.forEach(file => 
        file && fileData.append('supportingDocs', file));

      // Upload files
      await guestRequestHandler.post(
        `/upload-docs/${applicantId}`,
        fileData,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      );

      setSubmissionStatus({
        isSubmitting: false,
        step: 'success',
        message: 'Application submitted successfully!'
      });

      // Reset form and navigate after a short delay
      setTimeout(() => {
        setFormData({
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
          intake: "",
          passportPhoto: null,
          passportCopy: null,
          academicTranscripts: [],
          certificates: [],
          supportingDocs: []
        });
        navigate('/thank-you');
      }, 2000);
      
    } catch (error) {
      setSubmissionStatus({
        isSubmitting: false,
        step: 'error',
        message: error.response?.data?.error || 'Submission failed. Please try again.'
      });

      console.error('Submission error:', error);
    }
  };

  const stepVariants = {
    initial: { opacity: 0, x: 100 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -100 }
  };

  const steps = ["Personal Info", "Contact", "Academics", "Preferences", "Documents"];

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

        <form 
          onSubmit={handleSubmit} 
          onKeyDown={(e) => {
            if (e.key === 'Enter' && step < steps.length) {
              e.preventDefault();
              nextStep();
            }
          }}
        >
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
                <InputField icon={faUser} type="text" name="fullName" label={"Full Name"} placeholder="Full Name" value={formData.fullName} onChange={handleChange} onBlur={() => setTouched({...touched, fullName: true})} errors={errors} touched={touched} required />
                <InputField icon={faCalendar} type="date" name="dob" label={"Date of Birth"} value={formData.dob} onChange={handleChange} onBlur={() => setTouched({...touched, dob: true})} errors={errors} touched={touched} required />
                <div>
                  <p className="mb-1 text-xs font-medium">Gender<span className="text-sm text-(--error-color)">*</span></p>
                  <div className="relative">
                    <FontAwesomeIcon 
                      icon={faVenusMars} 
                      className={`absolute transform -translate-y-1/2 left-3 top-1/2 ${
                        errors.gender ? 'text-(--error-color) -translate-y-4' : 'text-gray-400'
                      }`} 
                    />
                    <select 
                      name="gender" 
                      value={formData.gender} 
                      onChange={handleChange}
                      onBlur={() => setTouched({...touched, gender: true})}
                      className={`w-full pl-10 p-3 px-5 py-2 border-2 rounded-md focus:border-(--secondary-color) duration-200 ${
                        errors.gender ? 'border-(--error-color)' : 'border-gray-300'
                      }`} 
                      required
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                    {touched.gender && errors.gender && (
                      <p className="mt-1 text-xs text-(--error-color)">{errors.gender}</p>
                    )}
                  </div>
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
                <InputField icon={faEnvelope} type="email" name="email" label={"Email"} placeholder="Email" value={formData.email} onChange={handleChange} onBlur={() => setTouched({...touched, email: true})} errors={errors} touched={touched} required />
                <InputField icon={faPhone} type="text" name="phone" label="Phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} onBlur={() => setTouched({...touched, phone: true})} errors={errors} touched={touched} required />
                <TextAreaField icon={faMapMarkerAlt} name="address" label="Address" placeholder="Address" value={formData.address} onChange={handleChange} onBlur={() => setTouched({...touched, address: true})} errors={errors} touched={touched} required />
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
                <InputField icon={faGraduationCap} type="text" name="highestQualification" label={"Highest Qualification"} placeholder="Highest Qualification" value={formData.highestQualification} onChange={handleChange} onBlur={() => setTouched({...touched, highestQualification: true})} errors={errors} touched={touched} required />
                <InputField icon={faUniversity} type="text" name="institution" label={"Institution Name"} placeholder="Institution Name" value={formData.institution} onChange={handleChange} onBlur={() => setTouched({...touched, institution: true})} errors={errors} touched={touched} required />
                <InputField icon={faCalendarCheck} type="text" name="yearOfPassing" label={"Year of Passing"} placeholder="Year of Passing" value={formData.yearOfPassing} onChange={handleChange} onBlur={() => setTouched({...touched, yearOfPassing: true})} errors={errors} touched={touched} required />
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
                <InputField icon={faGlobe} type="text" name="preferredCountry" label={"Preferred Country"} placeholder="Preferred Country" value={formData.preferredCountry} onChange={handleChange} onBlur={() => setTouched({...touched, preferredCountry: true})} errors={errors} touched={touched} required />
                <InputField icon={faBook} type="text" name="preferredCourse" label={"Preferred Course"} placeholder="Preferred Course" value={formData.preferredCourse} onChange={handleChange} onBlur={() => setTouched({...touched, preferredCourse: true})} errors={errors} touched={touched} required />
                <InputField icon={faClock} type="text" name="intake" label={"Intake"} placeholder="Intake Month/Year" value={formData.intake} onChange={handleChange} onBlur={() => setTouched({...touched, intake: true})} errors={errors} touched={touched} required />
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="step5"
                variants={stepVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold mb-6 text-(--secondary-color)">Upload Required Documents</h2>

                {/* Passport Sized Photo */}
                <FileUploadField name={"passportPhoto"} label={"Passport Sized Photo"} icon={faImage} accept="image/png, image/jpeg" handleChange required/>

                {/* Scanned Passport Copy */}
                <FileUploadField name={"passportCopy"} label={"Scanned Passport Copy (or any valid ID)"} icon={faPassport} accept="image/png, image/jpeg, .pdf" handleChange required/>

                {/* Academic Transcripts */}
                <FileUploadField name={"academicTranscripts"} label={"Academic Transcripts (Multiple Files Allowed)"} icon={faFileAlt} accept="image/png, image/jpeg, .pdf" multiple handleChange required/>

                {/* Certificates */}
                <FileUploadField name={"certificates"} label={"Certificates (Multiple Files Allowed)"} icon={faCertificate} accept="image/png, image/jpeg, .pdf" multiple handleChange required/>

                {/* Other Supporting Documents */}
                <FileUploadField name={"supportingDocs"} label={"Other Supporting Documents (Multiple Files Allowed)"} icon={faFolderOpen} accept="image/png, image/jpeg, .pdf" multiple handleChange />
              </motion.div>
            )}

          </AnimatePresence>

          <div className="flex justify-between mt-8">
            {step > 1 && (
              <button 
                type="button" // Explicitly set to button
                onClick={prevStep} 
                className="px-4 py-2 text-(--primary-color) font-bold cursor-pointer"
              >
                <FontAwesomeIcon icon="fa-solid fa-arrow-left" className="mr-2" /> Back
              </button>
            )}
            {step < steps.length ? (
              <button 
                type="button" // Explicitly set to button
                onClick={nextStep} 
                className="ml-auto px-4 py-2 bg-(--primary-color) text-white font-medium rounded hover:opacity-90 duration-200 cursor-pointer"
              >
                Next <FontAwesomeIcon icon="fa-solid fa-arrow-right" className="ml-2" />
              </button>
            ) : (
              <button 
                type="submit" // Only this button submits
                className="ml-auto px-4 py-2 bg-(--primary-color) text-white rounded hover:opacity-90 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={submissionStatus.isSubmitting}
              >
                Submit <FontAwesomeIcon icon="fa-solid fa-paper-plane" className="ml-2" />
              </button>
            )}
          </div>
        </form>
      </div>
      {submissionStatus.isSubmitting || submissionStatus.step === 'success' || submissionStatus.step === 'error' ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="relative w-11/12 max-w-md p-6 bg-white rounded-lg shadow-xl">
            {/* Loading spinner for creating/uploading */}
            {(submissionStatus.step === 'creating' || submissionStatus.step === 'uploading') && (
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 mb-4 border-4 border-blue-200 rounded-full border-t-blue-600 animate-spin"></div>
                <h3 className="mb-2 text-lg font-semibold text-gray-800">Processing</h3>
                <p className="text-center text-gray-600">{submissionStatus.message}</p>
              </div>
            )}

            {/* Success state */}
            {submissionStatus.step === 'success' && (
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center w-12 h-12 mb-4 bg-green-100 rounded-full">
                  {/* <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg> */}
                  <FontAwesomeIcon icon={faCheck} className="text-green-600" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-gray-800">Success!</h3>
                <p className="text-center text-gray-600">{submissionStatus.message}</p>
              </div>
            )}

            {/* Error state */}
            {submissionStatus.step === 'error' && (
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center w-12 h-12 mb-4 bg-red-100 rounded-full">
                  {/* <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg> */}
                  <FontAwesomeIcon icon={faXmark} className="text-red-600" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-gray-800">Error</h3>
                <p className="mb-4 text-center text-gray-600">{submissionStatus.message}</p>
                <button
                  onClick={() => setSubmissionStatus({ isSubmitting: false, step: '', message: '' })}
                  className="px-6 py-2 text-white transition-colors bg-(--primary-color) rounded-md hover:opacity-90 duration-200"
                >
                  Try Again
                </button>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </PageWrapper>
  );
};

export default ApplicantForm;