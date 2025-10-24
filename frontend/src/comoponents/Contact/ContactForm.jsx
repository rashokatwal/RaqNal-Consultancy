import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Animated } from "../../contexts/AnimationContext";
import { useState } from "react";
import guestRequestHandler from "../../helpers/guestRequestHandler";
import toast from 'react-hot-toast';

const ContactForm = () => {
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
        <div className="w-full max-w-6xl px-4 mx-auto my-10">
            <Animated type="slide-from-bottom" className="font-medium text-center text-2xl lg:text-3xl text-(--secondary-color) mb-2">
                Any questions or remarks? Just write us a message!
            </Animated>
            <Animated type="slide-from-bottom" delay={0.2} className="mb-8 text-lg text-center text-gray-600">
                We'll get back to you as soon as possible
            </Animated>
            
            <Animated type="slide-from-bottom" delay={0.4}>
                <div className="grid items-start grid-cols-1 gap-8 lg:grid-cols-2">
                    {/* Contact Form */}
                    <div className="p-6 bg-white border border-gray-100 shadow-sm lg:p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Name and Email Row */}
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div>
                                    <label className="block mb-2 text-sm font-medium text-gray-700">
                                        Name *
                                    </label>
                                    <input 
                                        type="text" 
                                        placeholder="Enter your name" 
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        className={`w-full px-4 py-3 text-sm border-b-2 focus:outline-none focus:border-(--primary-color) transition-all duration-200 ${
                                            formErrors.name ? "border-red-300 bg-red-50" : "border-gray-300"
                                        }`}
                                        required 
                                    />
                                    {formErrors.name && (
                                        <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>
                                    )}
                                </div>
                                <div>
                                    <label className="block mb-2 text-sm font-medium text-gray-700">
                                        Email *
                                    </label>
                                    <input 
                                        type="email" 
                                        placeholder="Enter a valid email address" 
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className={`w-full px-4 py-3 text-sm border-b-2 focus:outline-none focus:border-(--primary-color) transition-all duration-200 ${
                                            formErrors.email ? "border-red-300 bg-red-50" : "border-gray-300"
                                        }`}
                                        required 
                                    />
                                    {formErrors.email && (
                                        <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>
                                    )}
                                </div>
                            </div>

                            {/* Phone and Subject Row */}
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div>
                                    <label className="block mb-2 text-sm font-medium text-gray-700">
                                        Phone Number *
                                    </label>
                                    <input 
                                        type="tel" 
                                        placeholder="Enter your phone number" 
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        className={`w-full px-4 py-3 text-sm border-b-2 focus:outline-none focus:border-(--primary-color) transition-all duration-200 ${
                                            formErrors.phone ? "border-red-300 bg-red-50" : "border-gray-300"
                                        }`}
                                        required 
                                    />
                                    {formErrors.phone && (
                                        <p className="mt-1 text-sm text-red-600">{formErrors.phone}</p>
                                    )}
                                </div>
                                <div>
                                    <label className="block mb-2 text-sm font-medium text-gray-700">
                                        Subject *
                                    </label>
                                    <input 
                                        type="text" 
                                        placeholder="Enter your subject" 
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleInputChange}
                                        className={`w-full px-4 py-3 text-sm border-b-2 focus:outline-none focus:border-(--primary-color) transition-all duration-200 ${
                                            formErrors.subject ? "border-red-300 bg-red-50" : "border-gray-300"
                                        }`}
                                        required 
                                    />
                                    {formErrors.subject && (
                                        <p className="mt-1 text-sm text-red-600">{formErrors.subject}</p>
                                    )}
                                </div>
                            </div>

                            {/* Message */}
                            <div>
                                <label className="block mb-2 text-sm font-medium text-gray-700">
                                    Message *
                                </label>
                                <textarea 
                                    name="message" 
                                    rows="5" 
                                    placeholder="Enter your message (minimum 10 characters)"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    className={`w-full px-4 py-3 text-sm border-2 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-(--primary-color) focus:border-transparent transition-all duration-200 ${
                                        formErrors.message ? "border-red-300 bg-red-50" : "border-gray-300"
                                    }`}
                                    required
                                ></textarea>
                                {formErrors.message && (
                                    <p className="mt-1 text-sm text-red-600">{formErrors.message}</p>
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
                                        Sending...
                                    </span>
                                ) : (
                                    "Send Message"
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Contact Information */}
                    <Animated type="slide-from-bottom" delay={0.6} className="bg-(--accent-color) p-8 lg:p-10 border border-gray-200 h-full">
                        <div className="space-y-8">
                            <Animated type="slide-from-bottom" className="flex flex-col items-center text-center">
                                <div className="flex items-center justify-center bg-(--primary-color) rounded-full h-20 w-20 mb-4">
                                    <FontAwesomeIcon icon={"fa-solid fa-location-dot"} className="text-2xl text-white" />
                                </div>
                                <h2 className="text-xl text-(--secondary-color) font-semibold mb-2">ADDRESS</h2>
                                <p className="leading-relaxed text-gray-700">
                                    9th Street Sinkor,<br />1000 Monrovia 10, Liberia
                                </p>
                            </Animated>
                            
                            <Animated type="slide-from-bottom" delay={0.2} className="flex flex-col items-center text-center">
                                <div className="flex items-center justify-center bg-(--primary-color) rounded-full h-20 w-20 mb-4">
                                    <FontAwesomeIcon icon={"fa-solid fa-envelope"} className="text-2xl text-white" />
                                </div>
                                <h2 className="text-xl text-(--secondary-color) font-semibold mb-2">EMAIL</h2>
                                <p className="text-gray-700">
                                    raqnalconsultancy@gmail.com
                                </p>
                            </Animated>
                            
                            <Animated type="slide-from-bottom" delay={0.4} className="flex flex-col items-center text-center">
                                <div className="flex items-center justify-center bg-(--primary-color) rounded-full h-20 w-20 mb-4">
                                    <FontAwesomeIcon icon={"fa-solid fa-phone"} className="text-2xl text-white" />
                                </div>
                                <h2 className="text-xl text-(--secondary-color) font-semibold mb-2">PHONE</h2>
                                <p className="leading-relaxed text-gray-700">
                                    +91-7600300778<br />
                                    +231-776530971
                                </p>
                            </Animated>
                        </div>
                    </Animated>
                </div>
            </Animated>
        </div>
    );
};

export default ContactForm;