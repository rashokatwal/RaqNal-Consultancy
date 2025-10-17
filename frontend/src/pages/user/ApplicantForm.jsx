import React, { useRef, useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faCalendar, faVenusMars, faEnvelope, faPhone, faMapMarkerAlt, faGraduationCap, faUniversity, faCalendarCheck, faGlobe, faBook, faClock, faCheckCircle, faImage, faPassport, faFile, faCertificate, faFolderOpen, faFileAlt, faFolder, faCheck, faXmark, faExclamationCircle } from '@fortawesome/free-solid-svg-icons';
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
          errors?.[name] ? 'text-(--error-color) -translate-y-5.5' : 'text-gray-400'
        }`} 
      />
      <input 
        name={name}
        className={`w-full pl-12 pr-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-(--secondary-color) focus:border-(--secondary-color) transition-all duration-200 ${
          errors?.[name] ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-gray-400'
        }`} 
        {...props}
      />
      {touched?.[name] && errors?.[name] && (
        <p className="mt-3 text-xs text-(--error-color) flex items-start gap-2">
          <FontAwesomeIcon icon={faExclamationCircle} className="text-sm" />
          {errors[name]}
        </p>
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
        <p className="mt-2 text-xs text-(--error-color) flex items-start gap-2">
          <FontAwesomeIcon icon={faExclamationCircle} className="text-sm" />
          {errors[name]}
        </p>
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

      // setSubmissionStatus({
      //   isSubmitting: false,
      //   step: 'success',
      //   message: 'Application submitted successfully!'
      // });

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
      <div className="w-full max-w-4xl p-4 mx-auto my-6 bg-white border border-gray-100 shadow-lg rounded-xl sm:p-6 md:p-8 lg:my-12">
        <div className="mb-6 text-center sm:mb-8">
          <img src={coverImage} alt="Study Abroad" className="object-cover w-full h-40 mb-6 rounded-lg shadow-md sm:h-48 md:h-56" />
          <h1 className="mb-2 text-2xl font-bold text-gray-800 sm:text-3xl">Study Abroad Application</h1>
          <p className="text-base text-gray-600 sm:text-lg">Complete your application in simple steps</p>
        </div>

        {/* Enhanced Step Progress Bar */}
        <div className="relative mb-8 sm:mb-12">
          <div className="flex items-center justify-between">
            {steps.map((label, index) => {
              const current = index + 1;
              const isActive = step === current;
              const isCompleted = step > current;
              
              return (
                <div key={label} className="relative flex flex-col items-center flex-1">
                  {/* Connection Line - Hidden on mobile, visible on sm+ */}
                  {index < steps.length - 1 && (
                    <div className={`absolute top-3 left-1/2 w-full h-1 z-0 hidden sm:block ${
                      isCompleted ? 'bg-gradient-to-r from-(--primary-color) to-(--secondary-color)' : 
                      isActive ? 'bg-gradient-to-r from-(--primary-color) to-gray-300' : 
                      'bg-gray-200'
                    }`} />
                  )}
                  
                  {/* Step Circle */}
                  <div className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-300 sm:w-10 sm:h-10 ${
                    isActive 
                      ? 'bg-(--secondary-color) border-(--secondary-color) shadow-lg scale-110' 
                      : isCompleted 
                      ? 'bg-(--primary-color) border-(--primary-color) shadow-md' 
                      : 'bg-white border-gray-300'
                  }`}>
                    {isCompleted ? (
                      <FontAwesomeIcon icon={faCheckCircle} className="text-xs text-white sm:text-sm" />
                    ) : (
                      <span className={`text-xs font-semibold sm:text-sm ${
                        isActive ? 'text-white' : 'text-gray-500'
                      }`}>
                        {current}
                      </span>
                    )}
                  </div>
                  
                  {/* Step Label - Hidden on mobile, visible on sm+ */}
                  <p className={`hidden mt-2 text-xs font-medium transition-colors duration-200 sm:block sm:mt-3 sm:text-sm ${
                    isActive ? 'text-(--secondary-color) font-semibold' : 
                    isCompleted ? 'text-(--primary-color)' : 
                    'text-gray-400'
                  }`}>
                    {label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <form 
          onSubmit={handleSubmit} 
          onKeyDown={(e) => {
            if (e.key === 'Enter' && step < steps.length) {
              e.preventDefault();
              nextStep();
            }
          }}
          className="p-4 border border-gray-200 rounded-lg bg-gray-50 sm:p-6 md:p-8"
        >
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                variants={stepVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-4 sm:space-y-6"
              >
                <div className="mb-6 sm:mb-8">
                  <h2 className="mb-2 text-xl font-bold text-gray-800 sm:mb-3 sm:text-2xl">Personal Information</h2>
                  <p className="text-sm text-gray-600 sm:text-base">Please provide your basic personal details</p>
                </div>
                
                <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
                  <InputField 
                    icon={faUser} 
                    type="text" 
                    name="fullName" 
                    label="Full Name" 
                    placeholder="Enter your full name" 
                    value={formData.fullName} 
                    onChange={handleChange} 
                    onBlur={() => setTouched({...touched, fullName: true})} 
                    errors={errors} 
                    touched={touched} 
                    required 
                  />
                  
                  <InputField 
                    icon={faCalendar} 
                    type="date" 
                    name="dob" 
                    label="Date of Birth" 
                    value={formData.dob} 
                    onChange={handleChange} 
                    onBlur={() => setTouched({...touched, dob: true})} 
                    errors={errors} 
                    touched={touched} 
                    required 
                  />
                </div>
                
                <div className="w-full max-w-md">
                  <p className="mb-1 text-xs font-medium">Gender<span className="ml-1 text-red-500">*</span></p>
                  <div className="relative">
                    <FontAwesomeIcon 
                      icon={faVenusMars} 
                      className={`absolute transform -translate-y-1/2 left-3 top-1/2 ${
                        errors.gender ? 'text-(--error-color) -translate-y-5.5' : 'text-gray-400'
                      }`} 
                    />
                    <select 
                      name="gender" 
                      value={formData.gender} 
                      onChange={handleChange}
                      onBlur={() => setTouched({...touched, gender: true})}
                      className={`w-full pl-10 pr-4 py-2 border-2 rounded-lg focus:ring-2 focus:ring-(--secondary-color) focus:border-(--secondary-color) transition-all duration-200 sm:pl-12 sm:py-3 ${
                        errors.gender ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-gray-400'
                      }`} 
                      required
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                    {touched.gender && errors.gender && (
                      <p className="mt-2 text-xs text-(--error-color) flex items-start gap-2 sm:mt-3">
                        <FontAwesomeIcon icon={faExclamationCircle} className="text-sm" />
                        {errors.gender}
                      </p>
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
                className="space-y-4 sm:space-y-6"
              >
                <div className="mb-6 sm:mb-8">
                  <h2 className="mb-2 text-xl font-bold text-gray-800 sm:mb-3 sm:text-2xl">Contact Details</h2>
                  <p className="text-sm text-gray-600 sm:text-base">How can we reach you?</p>
                </div>
                
                <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
                  <InputField 
                    icon={faEnvelope} 
                    type="email" 
                    name="email" 
                    label="Email Address" 
                    placeholder="your.email@example.com" 
                    value={formData.email} 
                    onChange={handleChange} 
                    onBlur={() => setTouched({...touched, email: true})} 
                    errors={errors} 
                    touched={touched} 
                    required 
                  />
                  
                  <InputField 
                    icon={faPhone} 
                    type="text" 
                    name="phone" 
                    label="Phone Number" 
                    placeholder="+1 (555) 123-4567" 
                    value={formData.phone} 
                    onChange={handleChange} 
                    onBlur={() => setTouched({...touched, phone: true})} 
                    errors={errors} 
                    touched={touched} 
                    required 
                  />
                </div>
                
                <TextAreaField 
                  icon={faMapMarkerAlt} 
                  name="address" 
                  label="Complete Address" 
                  placeholder="Enter your full residential address" 
                  value={formData.address} 
                  onChange={handleChange} 
                  onBlur={() => setTouched({...touched, address: true})} 
                  errors={errors} 
                  touched={touched} 
                  required 
                />
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                variants={stepVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-4 sm:space-y-6"
              >
                <div className="mb-6 sm:mb-8">
                  <h2 className="mb-2 text-xl font-bold text-gray-800 sm:mb-3 sm:text-2xl">Academic Background</h2>
                  <p className="text-sm text-gray-600 sm:text-base">Tell us about your educational qualifications</p>
                </div>
                
                <div className="grid grid-cols-1 gap-4 sm:gap-6">
                  <InputField 
                    icon={faGraduationCap} 
                    type="text" 
                    name="highestQualification" 
                    label="Highest Qualification" 
                    placeholder="e.g., Bachelor of Science, High School Diploma" 
                    value={formData.highestQualification} 
                    onChange={handleChange} 
                    onBlur={() => setTouched({...touched, highestQualification: true})} 
                    errors={errors} 
                    touched={touched} 
                    required 
                  />
                  
                  <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
                    <InputField 
                      icon={faUniversity} 
                      type="text" 
                      name="institution" 
                      label="Institution Name" 
                      placeholder="Name of your school/university" 
                      value={formData.institution} 
                      onChange={handleChange} 
                      onBlur={() => setTouched({...touched, institution: true})} 
                      errors={errors} 
                      touched={touched} 
                      required 
                    />
                    
                    <InputField 
                      icon={faCalendarCheck} 
                      type="text" 
                      name="yearOfPassing" 
                      label="Year of Passing" 
                      placeholder="e.g., 2023" 
                      value={formData.yearOfPassing} 
                      onChange={handleChange} 
                      onBlur={() => setTouched({...touched, yearOfPassing: true})} 
                      errors={errors} 
                      touched={touched} 
                      required 
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                variants={stepVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-4 sm:space-y-6"
              >
                <div className="mb-6 sm:mb-8">
                  <h2 className="mb-2 text-xl font-bold text-gray-800 sm:mb-3 sm:text-2xl">Course Preferences</h2>
                  <p className="text-sm text-gray-600 sm:text-base">Where and what would you like to study?</p>
                </div>
                
                <div className="grid grid-cols-1 gap-4 sm:gap-6">
                  <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
                    <InputField 
                      icon={faGlobe} 
                      type="text" 
                      name="preferredCountry" 
                      label="Preferred Country" 
                      placeholder="e.g., United States, Canada, UK" 
                      value={formData.preferredCountry} 
                      onChange={handleChange} 
                      onBlur={() => setTouched({...touched, preferredCountry: true})} 
                      errors={errors} 
                      touched={touched} 
                      required 
                    />
                    
                    <InputField 
                      icon={faBook} 
                      type="text" 
                      name="preferredCourse" 
                      label="Preferred Course" 
                      placeholder="e.g., Computer Science, Business Administration" 
                      value={formData.preferredCourse} 
                      onChange={handleChange} 
                      onBlur={() => setTouched({...touched, preferredCourse: true})} 
                      errors={errors} 
                      touched={touched} 
                      required 
                    />
                  </div>
                  
                  <InputField 
                    icon={faClock} 
                    type="text" 
                    name="intake" 
                    label="Preferred Intake" 
                    placeholder="e.g., Fall 2024, Spring 2025" 
                    value={formData.intake} 
                    onChange={handleChange} 
                    onBlur={() => setTouched({...touched, intake: true})} 
                    errors={errors} 
                    touched={touched} 
                    required 
                  />
                </div>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="step5"
                variants={stepVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-6 sm:space-y-8"
              >
                <div className="mb-6 sm:mb-8">
                  <h2 className="mb-2 text-xl font-bold text-gray-800 sm:mb-3 sm:text-2xl">Required Documents</h2>
                  <p className="text-sm text-gray-600 sm:text-base">Upload all necessary documents for your application</p>
                </div>

                <div className="grid grid-cols-1">
                  <FileUploadField 
                    name="passportPhoto" 
                    label="Passport Sized Photo" 
                    description="Recent color photograph with white background" 
                    icon={faImage} 
                    accept="image/png, image/jpeg" 
                    handleChange 
                    required 
                  />

                  <FileUploadField 
                    name="passportCopy" 
                    label="Scanned Passport Copy" 
                    description="Clear copy of your passport or valid government ID" 
                    icon={faPassport} 
                    accept="image/png, image/jpeg, .pdf" 
                    handleChange 
                    required 
                  />

                  <FileUploadField 
                    name="academicTranscripts" 
                    label="Academic Transcripts" 
                    description="Official transcripts from all institutions attended" 
                    icon={faFileAlt} 
                    accept="image/png, image/jpeg, .pdf" 
                    multiple 
                    handleChange 
                    required 
                  />

                  <FileUploadField 
                    name="certificates" 
                    label="Certificates & Diplomas" 
                    description="Degree certificates, diplomas, and other qualifications" 
                    icon={faCertificate} 
                    accept="image/png, image/jpeg, .pdf" 
                    multiple 
                    handleChange 
                    required 
                  />

                  <FileUploadField 
                    name="supportingDocs" 
                    label="Additional Supporting Documents" 
                    description="Any other relevant documents (recommendation letters, test scores, etc.)" 
                    icon={faFolderOpen} 
                    accept="image/png, image/jpeg, .pdf" 
                    multiple 
                    handleChange 
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Enhanced Navigation Buttons */}
          <div className="flex flex-col gap-3 pt-6 mt-6 border-t border-gray-200 sm:flex-row sm:items-center sm:justify-between sm:pt-8 sm:mt-8">
            {step > 1 && (
              <button 
                type="button"
                onClick={prevStep} 
                className="flex items-center justify-center gap-2 px-4 py-2 font-semibold text-(--primary-color) bg-white border border-(--primary-color) rounded-lg hover:bg-(--primary-color) hover:text-white transition-all duration-200 cursor-pointer shadow-sm sm:px-6 sm:py-3 order-2 sm:order-1"
              >
                <FontAwesomeIcon icon="fa-solid fa-arrow-left" />
                <span>Previous</span>
              </button>
            )}
            
            {step < steps.length ? (
              <button 
                type="button"
                onClick={nextStep} 
                className="flex items-center justify-center gap-2 px-4 py-2 bg-(--primary-color) text-white font-semibold rounded-lg hover:bg-(--secondary-color) transition-all duration-200 cursor-pointer shadow-lg shadow-(--primary-color)/25 sm:px-8 sm:py-3 order-1 sm:order-2 sm:ml-auto"
              >
                <span>Continue</span>
                <FontAwesomeIcon icon="fa-solid fa-arrow-right" />
              </button>
            ) : (
              <button 
                type="submit"
                className="flex items-center justify-center order-1 gap-2 px-4 py-2 font-semibold text-white transition-all duration-200 bg-green-600 rounded-lg shadow-lg cursor-pointer hover:bg-green-700 shadow-green-600/25 disabled:opacity-50 disabled:cursor-not-allowed sm:px-8 sm:py-3 sm:order-2 sm:ml-auto"
                disabled={submissionStatus.isSubmitting}
              >
                {submissionStatus.isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white rounded-full border-t-transparent animate-spin"></div>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Application</span>
                    <FontAwesomeIcon icon="fa-solid fa-paper-plane" />
                  </>
                )}
              </button>
            )}
          </div>
        </form>

        {/* Enhanced Modal */}
        {submissionStatus.isSubmitting || submissionStatus.step === 'success' || submissionStatus.step === 'error' ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="relative w-full max-w-sm p-6 bg-white border border-gray-200 shadow-2xl rounded-2xl sm:max-w-md sm:p-8">
              {/* Loading spinner for creating/uploading */}
              {(submissionStatus.step === 'creating' || submissionStatus.step === 'uploading') && (
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 mb-4 border-4 border-blue-100 rounded-full border-t-blue-600 animate-spin sm:w-16 sm:h-16 sm:mb-6"></div>
                  <h3 className="mb-2 text-lg font-semibold text-gray-800 sm:mb-3 sm:text-xl">Processing Your Application</h3>
                  <p className="text-sm leading-relaxed text-gray-600 sm:text-base">{submissionStatus.message}</p>
                </div>
              )}

              {/* Error state */}
              {submissionStatus.step === 'error' && (
                <div className="flex flex-col items-center text-center">
                  <div className="flex items-center justify-center w-12 h-12 mb-4 bg-red-100 rounded-full sm:w-16 sm:h-16 sm:mb-6">
                    <FontAwesomeIcon icon={faXmark} className="text-xl text-red-600 sm:text-2xl" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-gray-800 sm:mb-3 sm:text-xl">Submission Error</h3>
                  <p className="mb-4 text-sm leading-relaxed text-gray-600 sm:mb-6 sm:text-base">{submissionStatus.message}</p>
                  <button
                    onClick={() => setSubmissionStatus({ isSubmitting: false, step: '', message: '' })}
                    className="px-6 py-2 text-white bg-(--primary-color) rounded-lg hover:bg-(--secondary-color) transition-colors duration-200 font-semibold sm:px-8 sm:py-3"
                  >
                    Try Again
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </PageWrapper>
  );
};

export default ApplicantForm;