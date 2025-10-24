import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useAnimation } from "../../contexts/AnimationContext";
import { useState } from "react";
import guestRequestHandler from "../../helpers/guestRequestHandler";
import toast from 'react-hot-toast';

const Contact = () => {
    const { Animated } = useAnimation();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
    });
    const [formErrors, setFormErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const validateForm = () => {
        const errors = {};

        // Name validation
        if (!formData.name.trim()) {
            errors.name = "Name is required";
        } else if (formData.name.trim().length < 2) {
            errors.name = "Name must be at least 2 characters";
        }

        // Email validation
        if (!formData.email.trim()) {
            errors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            errors.email = "Email is invalid";
        }

        // Phone validation
        if (!formData.phone.trim()) {
            errors.phone = "Phone number is required";
        } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(formData.phone.replace(/[\s\-\(\)]/g, ''))) {
            errors.phone = "Phone number is invalid";
        }

        // Subject validation
        if (!formData.subject.trim()) {
            errors.subject = "Subject is required";
        }

        // Message validation
        if (!formData.message.trim()) {
            errors.message = "Message is required";
        } else if (formData.message.trim().length < 10) {
            errors.message = "Message must be at least 10 characters";
        }

        return errors;
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Clear error when user starts typing
        if (formErrors[name]) {
            setFormErrors(prev => ({
                ...prev,
                [name]: ""
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const errors = validateForm();
        if (Object.keys(errors).length > 0) {
            setFormErrors(errors);
            return;
        }

        setIsSubmitting(true);
        
        // Simulate API call
        try {
            // console.log("Form submitted:", formData);
            // // Here you would typically make an API call
            // await new Promise(resolve => setTimeout(resolve, 1000));

            await guestRequestHandler.post('/submit-contact', formData);
            
            // Reset form on success
            setFormData({
                name: "",
                email: "",
                phone: "",
                subject: "",
                message: ""
            });
            setFormErrors({});
            // alert("Message sent successfully!");
            toast.success("Message sent successfully!");
            
        } catch (error) {
            console.error("Error submitting form:", error);
            toast.error("Failed to send message");
        } finally {
            setIsSubmitting(false);
        }
    };

    const isFormValid = () => {
        return (
            formData.name.trim() &&
            formData.email.trim() &&
            formData.phone.trim() &&
            formData.subject.trim() &&
            formData.message.trim() &&
            formData.message.trim().length >= 10 &&
            /\S+@\S+\.\S+/.test(formData.email) &&
            /^[\+]?[1-9][\d]{0,15}$/.test(formData.phone.replace(/[\s\-\(\)]/g, ''))
        );
    };

    return (
        <div className="text-center my-25 bg-[url('../src/assets/Contact/contact_hero_1.png')] bg-cover bg-center py-15 mt-40">
            <Animated type="slide-from-bottom" className="relative w-full m-auto mb-10 text-center">
                <h1 className="text-[1em] md:text-[1.2em] font-medium text-(--secondary-color) mb-2">CONTACT US</h1>
                <h2 className="text-[1.5em] md:text-[2.5em] font-semibold text-(--secondary-color) my-3">
                    Let's Get in Touch
                </h2>
                <p className="max-w-2xl mx-auto text-lg text-gray-600">
                    We would love to hear from you! Please fill out the form below and we'll get back to you as soon as possible.
                </p>
            </Animated>
            
            <div className="flex flex-col justify-center max-w-xl m-4 mx-auto overflow-hidden bg-white shadow-xl lg:max-w-5xl lg:flex-row lg:mx-auto">
                {/* Contact Form Section */}
                <Animated type="slide-from-bottom" delay={0.4} className={"p-8 lg:p-12 flex-1"}>
                    <form onSubmit={handleSubmit} className="max-w-[550px] mx-auto">
                        <p className="w-fit text-[1.5em] font-semibold text-(--secondary-color) mb-8">Send us a Message</p>
                        
                        {/* Name and Email Row */}
                        <div className="flex flex-col gap-6 mb-6 md:flex-row">
                            <div className="w-full">
                                <label className="block my-1 text-[0.9em] text-left font-medium text-gray-700">Name *</label>
                                <input 
                                    type="text" 
                                    placeholder="Enter your name" 
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className={`px-4 py-3 w-full border-b-2 focus:outline-none focus:border-(--primary-color) transition-all duration-200 ${
                                        formErrors.name ? "border-red-300 bg-red-50" : "border-gray-300"
                                    }`}
                                    required 
                                />
                                {formErrors.name && (
                                    <p className="mt-1 text-sm text-left text-red-600">{formErrors.name}</p>
                                )}
                            </div>
                            <div className="w-full">
                                <label className="block my-1 text-[0.9em] text-left font-medium text-gray-700">Email *</label>
                                <input 
                                    type="email" 
                                    placeholder="Enter a valid email address" 
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className={`px-4 py-3 w-full border-b-2 focus:outline-none focus:border-(--primary-color)  transition-all duration-200 ${
                                        formErrors.email ? "border-red-300 bg-red-50" : "border-gray-300"
                                    }`}
                                    required 
                                />
                                {formErrors.email && (
                                    <p className="mt-1 text-sm text-left text-red-600">{formErrors.email}</p>
                                )}
                            </div>
                        </div>

                        {/* Phone and Subject Row */}
                        <div className="flex flex-col gap-6 mb-6 md:flex-row">
                            <div className="w-full">
                                <label className="block my-1 text-[0.9em] text-left font-medium text-gray-700">Phone Number *</label>
                                <input 
                                    type="tel" 
                                    placeholder="Enter your phone number" 
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    className={`px-4 py-3 w-full border-b-2 focus:outline-none focus:border-(--primary-color)  transition-all duration-200 ${
                                        formErrors.phone ? "border-red-300 bg-red-50" : "border-gray-300"
                                    }`}
                                    required 
                                />
                                {formErrors.phone && (
                                    <p className="mt-1 text-sm text-left text-red-600">{formErrors.phone}</p>
                                )}
                            </div>
                            <div className="w-full">
                                <label className="block my-1 text-[0.9em] text-left font-medium text-gray-700">Subject *</label>
                                <input 
                                    type="text" 
                                    placeholder="Enter your subject" 
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleInputChange}
                                    className={`px-4 py-3 w-full border-b-2 focus:outline-none focus:border-(--primary-color)  transition-all duration-200 ${
                                        formErrors.subject ? "border-red-300 bg-red-50" : "border-gray-300"
                                    }`}
                                    required 
                                />
                                {formErrors.subject && (
                                    <p className="mt-1 text-sm text-left text-red-600">{formErrors.subject}</p>
                                )}
                            </div>
                        </div>

                        {/* Message */}
                        <div className="mb-6">
                            <label className="block my-1 text-[0.9em] text-left font-medium text-gray-700">Message *</label>
                            <textarea 
                                name="message" 
                                rows="5" 
                                placeholder="Enter your message (minimum 10 characters)"
                                value={formData.message}
                                onChange={handleInputChange}
                                className={`px-4 py-3 resize-none w-full border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-(--primary-color) focus:border-transparent transition-all duration-200 ${
                                    formErrors.message ? "border-red-300 bg-red-50" : "border-gray-300"
                                }`}
                                required
                            ></textarea>
                            {formErrors.message && (
                                <p className="mt-1 text-sm text-left text-red-600">{formErrors.message}</p>
                            )}
                            <div className="flex items-center justify-between mt-1">
                                <span className="text-xs text-gray-500">
                                    {formData.message.length}/10 characters minimum
                                </span>
                                {formData.message.length >= 10 && (
                                    <span className="text-xs text-green-600">✓ Minimum length reached</span>
                                )}
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button 
                            type="submit"
                            disabled={!isFormValid() || isSubmitting}
                            className={`w-full py-4 rounded-lg text-white font-medium transition-all duration-200 ${
                                !isFormValid() || isSubmitting
                                    ? "bg-gray-400 cursor-not-allowed"
                                    : "bg-(--primary-color) hover:bg-(--secondary-color) cursor-pointer transform hover:scale-105"
                            }`}
                        >
                            {isSubmitting ? (
                                <span className="flex items-center justify-center gap-2">
                                    <div className="w-5 h-5 border-2 border-white rounded-full border-t-transparent animate-spin"></div>
                                    Sending Message...
                                </span>
                            ) : (
                                "Send Message"
                            )}
                        </button>
                    </form>
                </Animated>

                {/* Contact Information Section */}
                <div className="min-h-full flex flex-col px-8 lg:min-w-sm lg:px-12 py-12 justify-between bg-(--secondary-color) font-light text-white">
                    <div>
                        <Animated type="slide-from-bottom" className="w-fit text-[1.5em] font-semibold mb-12">Contact Information</Animated>
                        
                        <Animated type="slide-from-bottom" delay={0.4} className="space-y-8">
                            <div className="flex items-start gap-4">
                                <FontAwesomeIcon icon={"fa-solid fa-location-dot"} className="text-white text-[1.2em] mt-1 flex-shrink-0" />
                                <div className="text-left">
                                    <h3 className="mb-1 font-semibold">ADDRESS</h3>
                                    <p className="text-[0.95em] text-gray-200 leading-relaxed">
                                        9th Street Sinkor,<br />1000 Monrovia 10, Liberia
                                    </p>
                                </div>
                            </div>
                            
                            <div className="flex items-start gap-4">
                                <FontAwesomeIcon icon={"fa-solid fa-envelope"} className="text-white text-[1.1em] mt-1 flex-shrink-0" />
                                <div className="text-left">
                                    <h3 className="mb-1 font-semibold">EMAIL</h3>
                                    <p className="text-[0.95em] text-gray-200">
                                        raqnalconsultancy@gmail.com
                                    </p>
                                </div>
                            </div>
                            
                            <div className="flex items-start gap-4">
                                <FontAwesomeIcon icon={"fa-solid fa-phone"} className="text-white text-[1.1em] mt-1 flex-shrink-0" />
                                <div className="text-left">
                                    <h3 className="mb-1 font-semibold">PHONE</h3>
                                    <p className="text-[0.95em] text-gray-200 leading-relaxed">
                                        +91-7600300778<br />
                                        +231-776530971
                                    </p>
                                </div>
                            </div>
                        </Animated>
                    </div>

                    {/* Social Media Links */}
                    <div className="flex items-center gap-3 mx-0 mt-12 w-fit">
                        <Animated type="slide-from-bottom" duration={0.3} className="flex items-center justify-center text-white text-[1em] text-center h-10 w-10 border border-white rounded-full cursor-pointer hover:bg-white hover:text-(--secondary-color) transition-all duration-200">
                            <FontAwesomeIcon icon="fa-brands fa-facebook-f" />
                        </Animated>
                        <Animated type="slide-from-bottom" delay={0.3} duration={0.3} className="flex items-center justify-center text-white text-[1em] text-center h-10 w-10 border border-white rounded-full cursor-pointer hover:bg-white hover:text-(--secondary-color) transition-all duration-200">
                            <FontAwesomeIcon icon="fa-brands fa-instagram" />
                        </Animated>
                        <Animated type="slide-from-bottom" delay={0.4} duration={0.3} className="flex items-center justify-center text-white text-[1em] text-center h-10 w-10 border border-white rounded-full cursor-pointer hover:bg-white hover:text-(--secondary-color) transition-all duration-200">
                            <FontAwesomeIcon icon="fa-brands fa-linkedin-in" />
                        </Animated>
                        <Animated type="slide-from-bottom" delay={0.5} duration={0.3} className="flex items-center justify-center text-white text-[1em] text-center h-10 w-10 border border-white rounded-full cursor-pointer hover:bg-white hover:text-(--secondary-color) transition-all duration-200">
                            <FontAwesomeIcon icon="fa-brands fa-twitter" />
                        </Animated>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contact;