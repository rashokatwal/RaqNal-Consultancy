import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import PageWrapper from "../../comoponents/PageWrapper";
import PaginationSection from "../../comoponents/common/PaginationSection";
import { useEffect, useState } from "react";
import authRequestHandler from "../../helpers/authRequestHandler";
import { toast } from "react-hot-toast";

const AdminAgents = () => {
    const itemsPerPage = 15;
    const [currentPage, setCurrentPage] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [agents, setAgents] = useState([]);
    const [showAddAgentPopup, setShowAddAgentPopup] = useState(false);
    const [showEditAgentPopup, setShowEditAgentPopup] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [actionType, setActionType] = useState(""); // "disable", "delete", "enable"
    const [selectedAgent, setSelectedAgent] = useState(null);
    
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        position: "",
        phone: "",
        password: "",
        confirmPassword: ""
    });
    const [editFormData, setEditFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        position: "",
        phone: ""
    });
    const [formErrors, setFormErrors] = useState({});
    const [editFormErrors, setEditFormErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [showPassword, setShowPassword] = useState({
        password: false,
        confirmPassword: false
    });

    const offset = currentPage * itemsPerPage;
    const currentItems = agents.slice(offset, offset + itemsPerPage);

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

    // Fetch agents (users with role 'agent')
    const fetchAgents = async () => {
        try {
            setLoading(true);
            const res = await authRequestHandler.get("/agents?page=1&limit=50");
            console.log("Fetched agents:", res.data.agents);
            setAgents(res.data.agents || []);
        } catch (err) {
            console.error("Error fetching agents", err);
            setError("Failed to fetch agents");
        } finally {
            setLoading(false);
        }
    }

    // Validation functions
    const validateForm = () => {
        const errors = {};

        // Required field validation
        if (!formData.firstName) errors.firstName = "First name is required";
        if (!formData.lastName) errors.lastName = "Last name is required";
        if (!formData.email) {
            errors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            errors.email = "Email is invalid";
        }
        if (!formData.position) errors.position = "Position is required";
        if (!formData.phone) errors.phone = "Phone number is required";
        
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

    const validateEditForm = () => {
        const errors = {};

        // Required field validation
        if (!editFormData.firstName) errors.firstName = "First name is required";
        if (!editFormData.lastName) errors.lastName = "Last name is required";
        if (!editFormData.email) {
            errors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(editFormData.email)) {
            errors.email = "Email is invalid";
        }
        if (!editFormData.position) errors.position = "Position is required";
        if (!editFormData.phone) errors.phone = "Phone number is required";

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

    const handleEditInputChange = (e) => {
        const { name, value } = e.target;
        setEditFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Clear error when user starts typing
        if (editFormErrors[name]) {
            setEditFormErrors(prev => ({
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

    // Create Agent (user with role 'agent')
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
            resetForm();
            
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

    // Edit Agent
    const handleEditSubmit = async (e) => {
        e.preventDefault();
        
        const errors = validateEditForm();
        if (Object.keys(errors).length > 0) {
            setEditFormErrors(errors);
            return;
        }

        setIsEditing(true);
        try {
            const res = await authRequestHandler.patch(`/${selectedAgent._id}`, editFormData);
            
            // Update local state
            setAgents(prev => prev.map(agent => 
                agent._id === selectedAgent._id ? { ...agent, ...editFormData } : agent
            ));
            
            // Close edit popup
            setShowEditAgentPopup(false);
            setSelectedAgent(null);
            
            console.log("Agent updated successfully:", res.data);
            
        } catch (err) {
            console.error("Error updating agent:", err);
            setEditFormErrors({
                submit: err.response?.data?.message || "Failed to update agent"
            });
        } finally {
            setIsEditing(false);
        }
    };

    const isFormValid = () => {
        return (
            formData.firstName &&
            formData.lastName &&
            formData.email &&
            formData.position &&
            formData.phone &&
            formData.password &&
            formData.confirmPassword &&
            formData.password === formData.confirmPassword &&
            formData.password.length >= 6 &&
            /\S+@\S+\.\S+/.test(formData.email)
        );
    };

    const isEditFormValid = () => {
        return (
            editFormData.firstName &&
            editFormData.lastName &&
            editFormData.email &&
            editFormData.position &&
            editFormData.phone &&
            /\S+@\S+\.\S+/.test(editFormData.email)
        );
    };

    const resetForm = () => {
        setFormData({
            firstName: "",
            lastName: "",
            email: "",
            position: "",
            phone: "",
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

    const resetEditForm = () => {
        setEditFormData({
            firstName: "",
            lastName: "",
            email: "",
            position: "",
            phone: ""
        });
        setEditFormErrors({});
        setShowEditAgentPopup(false);
        setSelectedAgent(null);
    };

    // Agent management functions
    const editDetails = (agent) => {
        setSelectedAgent(agent);
        setEditFormData({
            firstName: agent.firstName,
            lastName: agent.lastName,
            email: agent.email,
            position: agent.position,
            phone: agent.phone
        });
        setShowEditAgentPopup(true);
    };

    const disableAccess = async (agentId) => {
        try {
            await authRequestHandler.patch(`/${agentId}/disable`);
            setAgents(prev => prev.map(agent => 
                agent._id === agentId ? { ...agent, status: "disabled" } : agent
            ));
            setShowConfirmModal(false);
            setSelectedAgent(null);
            toast.success("Agent access disabled successfully");
        } catch (err) {
            console.error("Error disabling agent access:", err);
            toast.error("Failed to disable agent access");
        }
    };

    const enableAccess = async (agentId) => {
        try {
            await authRequestHandler.patch(`/${agentId}/enable`);
            setAgents(prev => prev.map(agent => 
                agent._id === agentId ? { ...agent, status: "active" } : agent
            ));
            toast.success("Agent access enabled successfully");
        } catch (err) {
            console.error("Error enabling agent access:", err);
            toast.error("Failed to enable agent access");
        }
    };

    const deleteAgent = async (agentId) => {
        try {
            await authRequestHandler.delete(`/${agentId}`);
            setAgents(prev => prev.filter(agent => agent._id !== agentId));
            setShowConfirmModal(false);
            setSelectedAgent(null);
            toast.success("Agent deleted successfully");
        } catch (err) {
            console.error("Error deleting agent:", err);
            toast.error("Failed to delete agent");
        }
    };

    const openConfirmModal = (agent, action) => {
        setSelectedAgent(agent);
        setActionType(action);
        setShowConfirmModal(true);
    };

    const handleConfirmAction = () => {
        if (!selectedAgent) return;

        if (actionType === "disable") {
            disableAccess(selectedAgent._id);
        } else if (actionType === "delete") {
            deleteAgent(selectedAgent._id);
        } else if (actionType === "enable") {
            enableAccess(selectedAgent._id);
            setShowConfirmModal(false);
            setSelectedAgent(null);
        }
    };

    const getStatusBadge = (status) => {
        const statusConfig = {
            active: { color: "bg-green-100 text-green-800 border-green-200", icon: "fa-solid fa-check" },
            disabled: { color: "bg-red-100 text-red-800 border-red-200", icon: "fa-solid fa-ban" },
            pending: { color: "bg-yellow-100 text-yellow-800 border-yellow-200", icon: "fa-regular fa-clock" }
        };
        
        const config = statusConfig[status] || statusConfig.active;
        
        return (
            <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full border ${config.color}`}>
                <FontAwesomeIcon icon={config.icon} className="text-xs" />
                {status?.charAt(0).toUpperCase() + status?.slice(1)}
            </span>
        );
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
                            <th className="px-4 py-5 text-left">STATUS</th>
                            <th className="px-4 py-5 text-left">EMPLOYED</th>
                            <th className="px-4 py-2 text-center">ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? 
                            <tr>
                                <td className="absolute top-[50%] left-[50%] translate-[-50%]" colSpan="7">
                                    <div className="flex flex-col items-center justify-center">
                                        <div className="w-8 h-8 border-4 border-(--primary-color) border-t-transparent rounded-full animate-spin mb-3"></div>
                                        <p className="text-gray-500">Loading agents...</p>
                                    </div>
                                </td>
                            </tr>
                        : null}
                        {error ? 
                            <tr>
                                <td className="absolute top-[50%] left-[50%] translate-[-50%]" colSpan="7">
                                    <div className="flex flex-col items-center justify-center">
                                        <FontAwesomeIcon icon="fa-solid fa-exclamation-triangle" className="mb-3 text-3xl text-red-400" />
                                        <p className="mb-1 text-gray-500">{error}</p>
                                        <button 
                                            className="px-4 py-2 text-sm text-(--primary-color) hover:underline"
                                            onClick={fetchAgents}
                                        >
                                            Try Again
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        : null}
                        {!loading && !error && agents.length === 0 ?
                            <tr>
                                <td colSpan="7" className="px-4 py-8 absolute top-[50%] left-[50%] translate-[-50%] text-center">
                                    <FontAwesomeIcon icon="fa-solid fa-user-tie" className="mb-3 text-3xl text-gray-400" />
                                    <p className="mb-1 text-gray-500">No agents found</p>
                                    <p className="text-sm text-gray-400">
                                        No agents have been created yet.
                                    </p>
                                </td>
                            </tr>
                        :
                        currentItems.map((agent) => (
                            <tr key={agent._id} className="border-b border-gray-200 cursor-pointer hover:bg-(--accent-color) transition-colors duration-200">
                                <td className="px-4 py-2">
                                    <p className="font-mono text-xs text-gray-500">{agent._id}</p>
                                </td>
                                <td className="flex items-center gap-3 p-4">
                                    <img src="..\src\assets\default-applicant.jpg" width={35} height={35} className="rounded-md" />
                                    <div>
                                        <p className="text-(--secondary-color) font-semibold">{`${agent.firstName} ${agent.lastName}`}</p>
                                        <p className="text-xs text-gray-500">{agent.email}</p>
                                        <p className="text-xs text-gray-400">{agent.phone}</p>
                                    </div>
                                </td>
                                <td className="px-4 py-2">{agent.position}</td>
                                <td className="px-4 py-2">
                                    {getStatusBadge(agent.status || "active")}
                                </td>
                                <td className="px-4 py-2">{formatDate(agent.createdAt)}</td>
                                <td className="px-4 py-2">
                                    <div className="flex items-center justify-center gap-2">
                                        <button 
                                            className="p-2 text-(--primary-color) transition duration-200 rounded-lg cursor-pointer hover:bg-blue-50 hover:scale-110"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                editDetails(agent);
                                            }}
                                            title="Edit Details"
                                        >
                                            <FontAwesomeIcon icon="fa-solid fa-edit" />
                                        </button>
                                        {agent?.status == "active" ? (
                                            <button 
                                                className="p-2 text-red-600 transition duration-200 rounded-lg cursor-pointer hover:bg-orange-50 hover:scale-110"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    openConfirmModal(agent, "disable");
                                                }}
                                                title="Disable Access"
                                            >
                                                <FontAwesomeIcon icon="fa-solid fa-lock" />
                                            </button>
                                        ) : (
                                            <button 
                                                className="p-2 text-(--success-color) transition duration-200 rounded-lg cursor-pointer hover:bg-green-50 hover:scale-110"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    openConfirmModal(agent, "enable");
                                                }}
                                                title="Enable Access"
                                            >
                                                <FontAwesomeIcon icon="fa-solid fa-unlock" />
                                            </button>
                                        )}
                                        <button 
                                            className="p-2 text-red-600 transition duration-200 rounded-lg cursor-pointer hover:bg-red-50 hover:scale-110"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                openConfirmModal(agent, "delete");
                                            }}
                                            title="Remove Agent"
                                        >
                                            <FontAwesomeIcon icon="fa-solid fa-trash" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <button 
                    className="px-5 py-3 bg-(--primary-color) text-white fixed bottom-25 right-20 rounded-md shadow-lg cursor-pointer flex gap-3 items-center justify-center text-sm hover:bg-(--secondary-color) transition-colors duration-200"
                    onClick={() => setShowAddAgentPopup(true)}
                >
                    <FontAwesomeIcon icon={"fa-solid fa-plus"} /> Add Agent
                </button>
            </div>
            
            {/* Pagination */}
            {agents.length > 0 && (
                <PaginationSection
                    pageCount={Math.ceil(agents.length / itemsPerPage)}
                    onPageChange={handlePageChange}
                    forcePage={currentPage}
                />
            )}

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
                                                    formErrors.firstName ? "border-red-300 bg-red-50" : "border-gray-300"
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
                                                    formErrors.lastName ? "border-red-300 bg-red-50" : "border-gray-300"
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
                                                    formErrors.position ? "border-red-300 bg-red-50" : "border-gray-300"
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
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-(--primary-color) focus:border-transparent transition-colors duration-200 ${
                                                    formErrors.phone ? "border-red-300 bg-red-50" : "border-gray-300"
                                                }`}
                                                placeholder="Enter phone number"
                                            />
                                            {formErrors.phone && (
                                                <p className="mt-1 text-sm text-red-600">{formErrors.phone}</p>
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
                                                formErrors.email ? "border-red-300 bg-red-50" : "border-gray-300"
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
                                                        formErrors.password ? "border-red-300 bg-red-50" : "border-gray-300"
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
                                                        formErrors.confirmPassword ? "border-red-300 bg-red-50" : "border-gray-300"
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
                                disabled={!isFormValid() || isSubmitting}
                            >
                                {isSubmitting ? "Creating..." : "Create Agent"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Agent Popup */}
            {showEditAgentPopup && selectedAgent && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="w-full max-w-2xl bg-white border border-gray-200 shadow-2xl rounded-2xl">
                        {/* Header */}
                        <div className="px-8 py-6 border-b border-gray-200">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center justify-center w-12 h-12 bg-(--accent-color) rounded-xl">
                                        <FontAwesomeIcon icon="fa-solid fa-user-edit" className="text-xl text-(--primary-color)" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800">Edit Agent</h3>
                                        <p className="mt-1 text-sm text-gray-600">Update agent information</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={resetEditForm}
                                    className="p-2 text-gray-400 transition-colors duration-200 cursor-pointer hover:text-gray-600"
                                >
                                    <FontAwesomeIcon icon="fa-solid fa-xmark" className="text-lg" />
                                </button>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="px-8 py-6 max-h-[60vh] overflow-y-auto">
                            <div className="space-y-6">
                                {editFormErrors.submit && (
                                    <div className="p-3 text-sm text-red-600 border border-red-200 rounded-lg bg-red-50">
                                        {editFormErrors.submit}
                                    </div>
                                )}
                                
                                <form onSubmit={handleEditSubmit} className="space-y-6">
                                    {/* Name Fields */}
                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div>
                                            <label className="block mb-2 text-sm font-medium text-gray-700">
                                                First Name *
                                            </label>
                                            <input 
                                                type="text" 
                                                name="firstName"
                                                value={editFormData.firstName}
                                                onChange={handleEditInputChange}
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-(--primary-color) focus:border-transparent transition-colors duration-200 ${
                                                    editFormErrors.firstName ? "border-red-300 bg-red-50" : "border-gray-300"
                                                }`}
                                                placeholder="Enter first name"
                                            />
                                            {editFormErrors.firstName && (
                                                <p className="mt-1 text-sm text-red-600">{editFormErrors.firstName}</p>
                                            )}
                                        </div>
                                        <div>
                                            <label className="block mb-2 text-sm font-medium text-gray-700">
                                                Last Name *
                                            </label>
                                            <input 
                                                type="text" 
                                                name="lastName"
                                                value={editFormData.lastName}
                                                onChange={handleEditInputChange}
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-(--primary-color) focus:border-transparent transition-colors duration-200 ${
                                                    editFormErrors.lastName ? "border-red-300 bg-red-50" : "border-gray-300"
                                                }`}
                                                placeholder="Enter last name"
                                            />
                                            {editFormErrors.lastName && (
                                                <p className="mt-1 text-sm text-red-600">{editFormErrors.lastName}</p>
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
                                                value={editFormData.position}
                                                onChange={handleEditInputChange}
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-(--primary-color) focus:border-transparent transition-colors duration-200 ${
                                                    editFormErrors.position ? "border-red-300 bg-red-50" : "border-gray-300"
                                                }`}
                                                placeholder="Enter position"
                                            />
                                            {editFormErrors.position && (
                                                <p className="mt-1 text-sm text-red-600">{editFormErrors.position}</p>
                                            )}
                                        </div>
                                        <div>
                                            <label className="block mb-2 text-sm font-medium text-gray-700">
                                                Phone Number *
                                            </label>
                                            <input 
                                                type="tel"
                                                name="phone"
                                                value={editFormData.phone}
                                                onChange={handleEditInputChange}
                                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-(--primary-color) focus:border-transparent transition-colors duration-200 ${
                                                    editFormErrors.phone ? "border-red-300 bg-red-50" : "border-gray-300"
                                                }`}
                                                placeholder="Enter phone number"
                                            />
                                            {editFormErrors.phone && (
                                                <p className="mt-1 text-sm text-red-600">{editFormErrors.phone}</p>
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
                                            value={editFormData.email}
                                            onChange={handleEditInputChange}
                                            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-(--primary-color) focus:border-transparent transition-colors duration-200 ${
                                                editFormErrors.email ? "border-red-300 bg-red-50" : "border-gray-300"
                                                }`}
                                            placeholder="Enter email address"
                                        />
                                        {editFormErrors.email && (
                                            <p className="mt-1 text-sm text-red-600">{editFormErrors.email}</p>
                                        )}
                                    </div>

                                    {/* Current Agent Info */}
                                    <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                                        <h4 className="mb-2 text-sm font-medium text-gray-700">Current Information</h4>
                                        <div className="grid grid-cols-2 gap-4 text-sm">
                                            <div>
                                                <span className="text-gray-500">Agent ID:</span>
                                                <p className="font-mono text-gray-700">{selectedAgent._id?.slice(-8)}</p>
                                            </div>
                                            {/* <div>
                                                <span className="text-gray-500">Role:</span>
                                                <p>{getRoleBadge(selectedAgent.role)}</p>
                                            </div> */}
                                            <div>
                                                <span className="text-gray-500">Status:</span>
                                                <p>{getStatusBadge(selectedAgent.status || "active")}</p>
                                            </div>
                                            <div>
                                                <span className="text-gray-500">Created:</span>
                                                <p className="text-gray-700">{formatDate(selectedAgent.createdAt)}</p>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3 px-8 py-6 border-t border-gray-200 bg-gray-50 rounded-b-xl">
                            <button 
                                className="flex-1 px-4 py-3 text-sm font-medium text-gray-700 transition-colors bg-white border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50"
                                onClick={resetEditForm}
                                disabled={isEditing}
                            >
                                Cancel
                            </button>
                            <button 
                                className={`flex-1 px-4 py-3 text-sm font-medium text-white rounded-lg cursor-pointer transition-colors ${
                                    !isEditFormValid() || isEditing
                                        ? "bg-gray-400 cursor-not-allowed"
                                        : "bg-(--primary-color) hover:bg-(--secondary-color)"
                                }`}
                                onClick={handleEditSubmit}
                                disabled={!isEditFormValid() || isEditing}
                            >
                                {isEditing ? "Updating..." : "Update Agent"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Confirmation Modal */}
            {showConfirmModal && selectedAgent && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="w-full max-w-md bg-white border border-gray-200 shadow-2xl rounded-2xl">
                        {/* Header */}
                        <div className="px-8 py-6 border-b border-gray-200">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className={`flex items-center justify-center w-12 h-12 rounded-xl ${
                                        actionType === "delete" ? "bg-red-100" : 
                                        actionType === "disable" ? "bg-orange-100" : "bg-green-100"
                                    }`}>
                                        <FontAwesomeIcon 
                                            icon={
                                                actionType === "delete" ? "fa-solid fa-trash" : 
                                                actionType === "disable" ? "fa-solid fa-lock" : "fa-solid fa-unlock"
                                            } 
                                            className={`text-xl ${
                                                actionType === "delete" ? "text-red-600" : 
                                                actionType === "disable" ? "text-orange-600" : "text-green-500"
                                            }`} 
                                        />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800">
                                            {actionType === "delete" ? "Delete Agent" : 
                                             actionType === "disable" ? "Disable Access" : "Enable Access"}
                                        </h3>
                                        <p className="mt-1 text-sm text-gray-600">
                                            {actionType === "delete" 
                                                ? "This action cannot be undone" 
                                                : actionType === "disable"
                                                ? "Agent will not be able to access the system"
                                                : "Agent will be able to access the system again"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="px-8 py-6">
                            <div className="space-y-4">
                                <p className="text-gray-700">
                                    Are you sure you want to {actionType === "delete" ? "delete" : 
                                    actionType === "disable" ? "disable access for" : "enable access for"} <strong>{selectedAgent.firstName} {selectedAgent.lastName}</strong>?
                                </p>
                                {actionType === "delete" && (
                                    <div className="p-3 text-sm text-red-600 border border-red-200 rounded-lg bg-red-50">
                                        <strong>Warning:</strong> This will permanently remove the agent and all associated data.
                                    </div>
                                )}
                                {actionType === "disable" && (
                                    <div className="p-3 text-sm text-orange-600 border border-orange-200 rounded-lg bg-orange-50">
                                        <strong>Note:</strong> The agent will not be able to login until access is re-enabled.
                                    </div>
                                )}
                                {actionType === "enable" && (
                                    <div className="p-3 text-sm text-green-600 border border-green-200 rounded-lg bg-green-50">
                                        <strong>Note:</strong> The agent will be able to login and access the system.
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3 px-8 py-6 border-t border-gray-200 bg-gray-50 rounded-b-xl">
                            <button 
                                className="flex-1 px-4 py-3 text-sm font-medium text-gray-700 transition-colors bg-white border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50"
                                onClick={() => {
                                    setShowConfirmModal(false);
                                    setSelectedAgent(null);
                                }}
                            >
                                Cancel
                            </button>
                            <button 
                                className={`flex-1 px-4 py-3 text-sm font-medium text-white rounded-lg cursor-pointer duration-200 ${
                                    actionType === "delete" 
                                        ? "bg-red-600 hover:bg-red-700" 
                                        : actionType === "disable"
                                        ? "bg-orange-600 hover:bg-orange-500"
                                        : "bg-green-600 hover:bg-green-500"
                                }`}
                                onClick={handleConfirmAction}
                            >
                                {actionType === "delete" ? "Delete Agent" : 
                                 actionType === "disable" ? "Disable Access" : "Enable Access"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </PageWrapper>
    )
}

export default AdminAgents;