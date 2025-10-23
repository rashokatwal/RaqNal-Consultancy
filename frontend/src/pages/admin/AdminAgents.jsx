import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import PageWrapper from "../../comoponents/PageWrapper";
import PaginationSection from "../../comoponents/common/PaginationSection";
import { useEffect, useState } from "react";
import authRequestHandler from "../../helpers/authRequestHandler";

const AdminAgents = () => {
    const data = [...Array(50).keys()]; // Example: 50 items
    const itemsPerPage = 15;
    const [currentPage, setCurrentPage] = useState(0);

    const offset = currentPage * itemsPerPage;
    const currentItems = data.slice(offset, offset + itemsPerPage);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [agents, setAgents] = useState([]);
    const [showAddAgentPopup, setShowAddAgentPopup] = useState(false);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        position: "",
        phoneNumber: "",
        password: "",
        confirmPassword: ""
    });
    const [formErrors, setFormErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showPassword, setShowPassword] = useState({
        password: false,
        confirmPassword: false
    });

    const handlePageChange = ({ selected }) => {
        setCurrentPage(selected);
    };

    const formatDate = (isoDate) => {
        const date = new Date(isoDate);
        return date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    const fetchAgents = async () => {
        try {
            setLoading(true);
            const res = await authRequestHandler.get("/agents?page=1&limit=15");
            setAgents(res.data.agents);
        } catch (err) {
            console.error("Error fetching applications", err);
            setError("Failed to fetch applications");
        } finally {
            setLoading(false);
        }
    }

    const validateForm = () => {
        const errors = {};

        // Required field validation
        if (!formData.firstName.trim()) errors.firstName = "First name is required";
        if (!formData.lastName.trim()) errors.lastName = "Last name is required";
        if (!formData.email.trim()) {
            errors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            errors.email = "Email is invalid";
        }
        if (!formData.position.trim()) errors.position = "Position is required";
        if (!formData.phoneNumber.trim()) errors.phoneNumber = "Phone number is required";
        
        // Password validation
        if (!formData.password) {
            errors.password = "Password is required";
        } else if (formData.password.length < 6) {
            errors.password = "Password must be at least 6 characters";
        }
        
        if (!formData.confirmPassword) {
            errors.confirmPassword = "Please confirm your password";
        } else if (formData.password !== formData.confirmPassword) {
            errors.confirmPassword = "Passwords do not match";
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

    const togglePasswordVisibility = (field) => {
        setShowPassword(prev => ({
            ...prev,
            [field]: !prev[field]
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const errors = validateForm();
        if (Object.keys(errors).length > 0) {
            setFormErrors(errors);
            return;
        }

        setIsSubmitting(true);
        try {
            // Prepare data for API call (exclude confirmPassword)
            const { confirmPassword, ...agentData } = formData;
            
            const res = await authRequestHandler.post("/create-agent", agentData);
            
            // Refresh agents list
            await fetchAgents();
            
            // Reset form and close popup
            setFormData({
                firstName: "",
                lastName: "",
                email: "",
                position: "",
                phoneNumber: "",
                password: "",
                confirmPassword: ""
            });
            setFormErrors({});
            setShowAddAgentPopup(false);
            
            console.log("Agent created successfully:", res.data);
            
        } catch (err) {
            console.error("Error creating agent:", err);
            setFormErrors({
                submit: err.response?.data?.message || "Failed to create agent"
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const isFormValid = () => {
        return (
            formData.firstName.trim() &&
            formData.lastName.trim() &&
            formData.email.trim() &&
            formData.position.trim() &&
            formData.phoneNumber.trim() &&
            formData.password &&
            formData.confirmPassword &&
            formData.password === formData.confirmPassword &&
            formData.password.length >= 6 &&
            /\S+@\S+\.\S+/.test(formData.email)
        );
    };

    const resetForm = () => {
        setFormData({
            firstName: "",
            lastName: "",
            email: "",
            position: "",
            phoneNumber: "",
            password: "",
            confirmPassword: ""
        });
        setFormErrors({});
        setShowAddAgentPopup(false);
        setShowPassword({
            password: false,
            confirmPassword: false
        });
    };

    useEffect(() => {
        fetchAgents();
    }, []);

    return (
        <PageWrapper className={"h-full"}>
            <div className="overflow-y-auto min-h-[90%] max-h-100 min-w-full bg-white shadow-sm p-5 pt-0 rounded-md">
                <table className="w-full h-full max-h-full text-sm table-auto">
                    <thead className="sticky top-0 bg-white">
                        <tr className="text-xs border-b border-gray-200">
                            <th className="px-4 py-5 text-left">AGENT ID</th>
                            <th className="px-4 py-5 text-left">AGENT</th>
                            <th className="px-4 py-5 text-left">POSITION</th>
                            <th className="px-4 py-5 text-left">EMPLOYED</th>
                            <th className="px-4 py-2 text-left"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? 
                            <tr>
                                <td className="absolute top-[50%] left-[50%] translate-[-50%]" colSpan="6">Loading...</td>
                            </tr>
                        : null}
                        {error ? 
                            <tr>
                                <td className="absolute top-[50%] left-[50%] translate-[-50%]" colSpan="6">{error}</td>
                            </tr>
                        : null}
                        {agents.length === 0 ?
                            <tr>
                                <td colSpan="6" className="px-4 py-8 absolute top-[50%] left-[50%] translate-[-50%] text-center">
                                    <FontAwesomeIcon icon="fa-solid fa-user-tie" className="mb-3 text-3xl text-gray-400" />
                                    <p className="mb-1 text-gray-500">No agents found</p>
                                    <p className="text-sm text-gray-400">
                                        No agents have been formed yet.
                                    </p>
                                </td>
                            </tr>
                        :
                        agents.map((agent, index) => (
                            <tr key={agent._id} className="border-b border-gray-200 cursor-pointer hover:bg-(--accent-color) transition-colors duration-200">
                                <td className="px-4 py-2">{agent._id}</td>
                                <td className="flex items-center gap-3 p-4">
                                    <img src="..\src\assets\default-applicant.jpg" width={35} height={35} className="rounded-md" />
                                    <div>
                                        <p className="text-(--secondary-color) font-semibold">{`${agent.firstName} ${agent.lastName}`}</p>
                                        <p className="text-xs text-gray-500">{agent.email}</p>
                                    </div>
                                </td>
                                <td className="px-4 py-2">{agent.position}</td>
                                <td className="px-4 py-2">{formatDate(agent.createdAt)}</td>
                                <td className="px-4 py-2">Edit</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <button 
                    className="px-5 py-3 bg-(--primary-color) text-white fixed bottom-25 right-20 rounded-md shadow-lg cursor-pointer flex gap-3 items-center justify-center text-sm"
                    onClick={() => setShowAddAgentPopup(true)}
                >
                    <FontAwesomeIcon icon={"fa-solid fa-plus"} /> Add Agent
                </button>
            </div>
            <PaginationSection
                pageCount={Math.ceil(agents.length / itemsPerPage)}
                onPageChange={handlePageChange}
                forcePage={currentPage}
            />

            {/* Add Agent Popup */}
            {showAddAgentPopup && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="w-full max-w-2xl bg-white border border-gray-200 shadow-2xl rounded-2xl">
                        {/* Header */}
                        <div className="px-8 py-6 border-b border-gray-200">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center justify-center w-12 h-12 bg-(--accent-color) rounded-xl">
                                        <FontAwesomeIcon icon="fa-solid fa-user-plus" className="text-xl text-(--primary-color)" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800">Add New Agent</h3>
                                        <p className="mt-1 text-sm text-gray-600">Create a new agent account</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={resetForm}
                                    className="p-2 text-gray-400 transition-colors duration-200 cursor-pointer hover:text-gray-600"
                                >
                                    <FontAwesomeIcon icon="fa-solid fa-xmark" className="text-lg" />
                                </button>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="px-8 py-6 max-h-[60vh] overflow-y-auto">
                            <div className="space-y-6">
                                {formErrors.submit && (
                                    <div className="p-3 text-sm text-red-600 border border-red-200 rounded-lg bg-red-50">
                                        {formErrors.submit}
                                    </div>
                                )}
                                
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Name Fields */}
                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div>
                                            <label className="block mb-2 text-sm font-medium text-gray-700">
                                                First Name *
                                            </label>
                                            <input 
                                                type="text" 
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleInputChange}
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-(--primary-color) focus:border-transparent transition-colors duration-200 ${
                                                    formErrors.firstName ? "border-red-300" : "border-gray-300"
                                                }`}
                                                placeholder="Enter first name"
                                            />
                                            {formErrors.firstName && (
                                                <p className="mt-1 text-sm text-red-600">{formErrors.firstName}</p>
                                            )}
                                        </div>
                                        <div>
                                            <label className="block mb-2 text-sm font-medium text-gray-700">
                                                Last Name *
                                            </label>
                                            <input 
                                                type="text" 
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleInputChange}
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-(--primary-color) focus:border-transparent transition-colors duration-200 ${
                                                    formErrors.lastName ? "border-red-300" : "border-gray-300"
                                                }`}
                                                placeholder="Enter last name"
                                            />
                                            {formErrors.lastName && (
                                                <p className="mt-1 text-sm text-red-600">{formErrors.lastName}</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Contact Fields */}
                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div>
                                            <label className="block mb-2 text-sm font-medium text-gray-700">
                                                Position *
                                            </label>
                                            <input 
                                                type="text" 
                                                name="position"
                                                value={formData.position}
                                                onChange={handleInputChange}
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-(--primary-color) focus:border-transparent transition-colors duration-200 ${
                                                    formErrors.position ? "border-red-300" : "border-gray-300"
                                                }`}
                                                placeholder="Enter position"
                                            />
                                            {formErrors.position && (
                                                <p className="mt-1 text-sm text-red-600">{formErrors.position}</p>
                                            )}
                                        </div>
                                        <div>
                                            <label className="block mb-2 text-sm font-medium text-gray-700">
                                                Phone Number *
                                            </label>
                                            <input 
                                                type="tel" 
                                                name="phoneNumber"
                                                value={formData.phoneNumber}
                                                onChange={handleInputChange}
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-(--primary-color) focus:border-transparent transition-colors duration-200 ${
                                                    formErrors.phoneNumber ? "border-red-300" : "border-gray-300"
                                                }`}
                                                placeholder="Enter phone number"
                                            />
                                            {formErrors.phoneNumber && (
                                                <p className="mt-1 text-sm text-red-600">{formErrors.phoneNumber}</p>
                                            )}
                                        </div>
                                    </div>
                                    
                                    {/* Email */}
                                    <div>
                                        <label className="block mb-2 text-sm font-medium text-gray-700">
                                            Email Address *
                                        </label>
                                        <input 
                                            type="email" 
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-(--primary-color) focus:border-transparent transition-colors duration-200 ${
                                                formErrors.email ? "border-red-300" : "border-gray-300"
                                            }`}
                                            placeholder="Enter email address"
                                        />
                                        {formErrors.email && (
                                            <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>
                                        )}
                                    </div>

                                    {/* Password Fields */}
                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div>
                                            <label className="block mb-2 text-sm font-medium text-gray-700">
                                                Password *
                                            </label>
                                            <div className="relative">
                                                <input 
                                                    type={showPassword.password ? "text" : "password"}
                                                    name="password"
                                                    value={formData.password}
                                                    onChange={handleInputChange}
                                                    className={`w-full px-4 py-3 pr-10 border rounded-lg focus:outline-none focus:ring-2 focus:ring-(--primary-color) focus:border-transparent transition-colors duration-200 ${
                                                        formErrors.password ? "border-red-300" : "border-gray-300"
                                                    }`}
                                                    placeholder="Set password (min. 6 characters)"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => togglePasswordVisibility('password')}
                                                    className="absolute text-gray-400 transition-colors duration-200 transform -translate-y-1/2 cursor-pointer right-3 top-1/2 hover:text-gray-600"
                                                >
                                                    <FontAwesomeIcon 
                                                        icon={showPassword.password ? "fa-solid fa-eye-slash" : "fa-solid fa-eye"} 
                                                        className="text-sm"
                                                    />
                                                </button>
                                            </div>
                                            {formErrors.password && (
                                                <p className="mt-1 text-sm text-red-600">{formErrors.password}</p>
                                            )}
                                        </div>
                                        <div>
                                            <label className="block mb-2 text-sm font-medium text-gray-700">
                                                Confirm Password *
                                            </label>
                                            <div className="relative">
                                                <input 
                                                    type={showPassword.confirmPassword ? "text" : "password"}
                                                    name="confirmPassword"
                                                    value={formData.confirmPassword}
                                                    onChange={handleInputChange}
                                                    className={`w-full px-4 py-3 pr-10 border rounded-lg focus:outline-none focus:ring-2 focus:ring-(--primary-color) focus:border-transparent transition-colors duration-200 ${
                                                        formErrors.confirmPassword ? "border-red-300" : "border-gray-300"
                                                    }`}
                                                    placeholder="Confirm password"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => togglePasswordVisibility('confirmPassword')}
                                                    className="absolute text-gray-400 transition-colors duration-200 transform -translate-y-1/2 cursor-pointer right-3 top-1/2 hover:text-gray-600"
                                                >
                                                    <FontAwesomeIcon 
                                                        icon={showPassword.confirmPassword ? "fa-solid fa-eye-slash" : "fa-solid fa-eye"} 
                                                        className="text-sm"
                                                    />
                                                </button>
                                            </div>
                                            {formErrors.confirmPassword && (
                                                <p className="mt-1 text-sm text-red-600">{formErrors.confirmPassword}</p>
                                            )}
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3 px-8 py-6 border-t border-gray-200 bg-gray-50 rounded-b-xl">
                            <button 
                                className="flex-1 px-4 py-3 text-sm font-medium text-gray-700 transition-colors bg-white border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50"
                                onClick={resetForm}
                                disabled={isSubmitting}
                            >
                                Cancel
                            </button>
                            <button 
                                className={`flex-1 px-4 py-3 text-sm font-medium text-white rounded-lg cursor-pointer transition-colors ${
                                    !isFormValid() || isSubmitting
                                        ? "bg-gray-400 cursor-not-allowed"
                                        : "bg-(--primary-color) hover:bg-(--secondary-color)"
                                }`}
                                onClick={handleSubmit}
                                // disabled={!isFormValid() || isSubmitting}
                            >
                                {isSubmitting ? "Creating..." : "Create Agent"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </PageWrapper>
    )
}

export default AdminAgents;