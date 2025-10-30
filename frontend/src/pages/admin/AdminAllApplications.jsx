import { useEffect, useState } from "react";
import PageWrapper from "../../comoponents/PageWrapper";
import PaginationSection from "../../comoponents/common/PaginationSection";
import { useNavigation } from "../../contexts/NavigationContext";
import authRequestHandler from "../../helpers/authRequestHandler";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import toast from 'react-hot-toast';
import ApplicationsSkeleton from "../../comoponents/common/ApplicationsSkeleton";
import ThumbnailImage from "../../comoponents/common/ThumbnailImage";

const AdminAllApplications = () => {
    const { navigate } = useNavigation();
    const itemsPerPage = 15;
    const [currentPage, setCurrentPage] = useState(0);

    const offset = currentPage * itemsPerPage;
    
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [applications, setApplications] = useState([]);
    const [agents, setAgents] = useState([]);
    const [selectedApplication, setSelectedApplication] = useState(null);
    const [assigning, setAssigning] = useState(false);
    const [selectedAgent, setSelectedAgent] = useState("");
    
    const [taskTitle, setTaskTitle] = useState("");
    const [taskDescription, setTaskDescription] = useState("");
    const [taskDeadline, setTaskDeadline] = useState("");

    const currentItems = applications.slice(offset, offset + itemsPerPage);

    const getStatusBadge = (status) => {
        const statusConfig = {
            pending: { color: "bg-yellow-100 text-yellow-800 border-yellow-200", icon: "fa-regular fa-clock" },
            rejected: { color: "bg-red-100 text-red-800 border-red-200", icon: "fa-solid fa-xmark" },
            approved: { color: "bg-green-100 text-green-800 border-green-200", icon: "fa-solid fa-check" }
        };
        
        const config = statusConfig[status] || statusConfig.pending;
        
        return (
            <span className={`inline-flex items-center\ gap-1 px-3 py-1 text-xs font-medium rounded-full border ${config.color}`}>
                <FontAwesomeIcon icon={config.icon} className="text-xs" />
                {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
            </span>
        );
    };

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

    const fetchApplications = async () => {
        try {
            setLoading(true);
            const res = await authRequestHandler.get(
                "/applications/all?page=1&limit=15"
            );
            setApplications(res.data.applications);
        } catch (err) {
            console.error("Error fetching applications", err);
            setError("Failed to fetch applications");
        } finally {
            setLoading(false);
        }
    };

    const fetchAgents = async () => {
        try {
            const res = await authRequestHandler.get("/agents");
            setAgents(res.data.agents);
        } catch (err) {
            console.error("Error fetching agents", err);
        }
    };

    const assignApplication = async () => {
        if (!selectedApplication || !selectedAgent || !taskTitle || !taskDescription) {
            toast.error("Please fill all required fields");
            return;
        }

        const taskData = {
            title: taskTitle,
            description: taskDescription,
            deadline: taskDeadline ? new Date(taskDeadline) : null,
            assignedTo: selectedAgent,
            relatedApplication: selectedApplication,
        };
        
        try {
            setAssigning(true);
            
            // Create task and assign application in sequence
            const taskResponse = await authRequestHandler.post('/task/create', taskData);
            await authRequestHandler.put(`/application/${selectedApplication}/assign`, {
                agentId: selectedAgent,
            });
            
            // Reset state
            setSelectedApplication(null);
            setSelectedAgent("");
            setTaskTitle("");
            setTaskDescription("");
            setTaskDeadline("");
            
            fetchApplications();
            toast.success("Task created and application assigned successfully");
            
        } catch (err) {
            console.error("Error in assignment process", err);
            toast.error(err.response?.data?.message || "Failed to create task and assign application");
        } finally {
            setAssigning(false);
        }
    };

    useEffect(() => {
        fetchApplications();
        fetchAgents();
    }, [currentPage]);

    return (
        <PageWrapper className={"h-full"}>
            <div className="relative overflow-y-auto min-h-[90%] max-h-100 min-w-full bg-white shadow-sm p-5 pt-0 rounded-md">
                <table className="w-full h-full max-h-full text-sm table-auto"> 
                    <thead className="sticky top-0 z-20 bg-white">
                        <tr className="text-xs border-b border-gray-200">
                            <th className="px-4 py-5 text-left">APPLICATION ID</th>
                            <th className="px-4 py-5 text-left">APPLICANT</th>
                            <th className="px-4 py-5 text-left">COLLEGE</th>
                            <th className="px-4 py-5 text-center">STATUS</th>
                            <th className="px-4 py-5 text-left">CREATED</th>
                            <th className="px-4 py-5 text-left">ASSIGNED TO</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading && Array.from({ length: 10 }).map((_, index) => (
                            <ApplicationsSkeleton key={index} />
                          )) 
                        }
                        {error ? 
                            <tr>
                                <td  className="absolute top-[50%] left-[50%] translate-[-50%]" colSpan="6">{error}</td>
                            </tr>
                        : 
                            null
                        }
                        {currentItems.length === 0 ?
                            <tr>
                                <td colSpan="6" className="px-4 py-8 absolute top-[50%] left-[50%] translate-[-50%] text-center">
                                    <FontAwesomeIcon icon="fa-regular fa-folder-open" className="mb-3 text-3xl text-gray-400" />
                                    <p className="mb-1 text-gray-500">No applications found</p>
                                    <p className="text-sm text-gray-400">
                                        No applications have been submitted yet.
                                    </p>
                                </td>
                            </tr>
                        :
                        currentItems.map((application, index) => (
                            <tr 
                                key={index}
                                className="border-b border-gray-200 cursor-pointer hover:bg-(--accent-color) transition-colors duration-200"
                                onClick={() => navigate(`/admin/application/${application._id}`)}
                            >
                                <td className="px-4 py-2">
                                    <code className="px-2 py-1 text-xs text-gray-500" onClick={(e) => {
                                        e.stopPropagation();
                                        navigator.clipboard.writeText(application._id);
                                        toast.success("Application ID copied to clipboard");
                                    }}>
                                        {application._id}
                                    </code>
                                </td>
                                <td className="flex items-center gap-3 p-4">
                                    {/* <img src={fetchFile(application.files.passportPhotoThumbnail, application._id)} width={35} height={35} className="rounded-md" /> */}
                                    <div className="flex items-center gap-3">
                                        <ThumbnailImage 
                                            filename={application.files?.passportPhotoThumbnail} 
                                            applicantId={application._id} 
                                        />
                                        <div className="min-w-0">
                                            <p className="font-semibold text-gray-900 truncate max-w-[150px]">
                                                {application.fullName}
                                            </p>
                                            <p className="text-xs text-gray-500 truncate max-w-[150px]">
                                                {application.email}
                                            </p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-4 py-2">
                                    <span className="font-normal text-gray-600">
                                        {application.preferredCountry}
                                    </span>
                                </td>
                                <td className="px-4 py-2">
                                    <div className="flex justify-center">
                                        {/* <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] text-white font-medium uppercase tracking-wide ${statusColor[application.status]}`}>
                                            {application.status}
                                        </span> */}
                                        {getStatusBadge(application.status)}
                                    </div>
                                </td>
                                <td className="px-4 py-2">
                                    <span className="text-gray-600 whitespace-nowrap">
                                        {formatDate(application.createdAt)}
                                    </span>
                                </td>
                                <td className="px-4 py-2">
                                    {application.assignedTo == null ? (
                                        <button 
                                            className="text-xs font-medium cursor-pointer rounded-sm text-(--primary-color) transition-all duration-200 hover:opacity-70 hover:scale-105"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setSelectedApplication(application._id);
                                            }}
                                        >
                                            <FontAwesomeIcon icon="fa-solid fa-user-plus" className="mr-1" />
                                            Assign
                                        </button>
                                    )
                                    : 
                                    <div>
                                        <p className="text-(--secondary-color) font-semibold">{application.assignedTo.firstName + " " + application.assignedTo.lastName}</p>
                                        <p className="text-xs text-gray-500">{application.assignedTo.email}</p>
                                    </div>}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Assignment Dropdown/Modal */}
            {selectedApplication && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="w-full max-w-2xl bg-white border border-gray-200 shadow-2xl rounded-2xl">
                        {/* Header */}
                        <div className="px-8 py-6 border-b border-gray-200">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center justify-center w-12 h-12 bg-(--accent-color) rounded-xl">
                                        <FontAwesomeIcon icon="fa-solid fa-tasks" className="text-xl text-(--primary-color)" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800">Create Task for Agent</h3>
                                        <p className="mt-1 text-sm text-gray-600">Assign this application to an agent as a task with details</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => {
                                        setSelectedApplication(null);
                                        setSelectedAgent("");
                                        setTaskTitle("");
                                        setTaskDescription("");
                                        setTaskDeadline("");
                                        // setTaskStatus("pending");
                                    }}
                                    className="p-2 text-gray-400 transition-colors duration-200 cursor-pointer hover:text-gray-600"
                                    disabled={assigning}
                                >
                                    <FontAwesomeIcon icon="fa-solid fa-xmark" className="text-lg" />
                                </button>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="px-8 py-6 max-h-[60vh] overflow-y-auto">
                            <div className="space-y-6">
                                {/* Task Title */}
                                <div>
                                    <label className="block mb-2 text-sm font-medium text-gray-700">
                                        Task Title *
                                    </label>
                                    <input
                                        type="text"
                                        className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-(--primary-color) focus:border-transparent transition-colors duration-200 ${
                                            assigning ? "bg-gray-100 cursor-not-allowed" : "bg-white border-gray-300"
                                        }`}
                                        placeholder="Enter task title..."
                                        value={taskTitle}
                                        onChange={(e) => setTaskTitle(e.target.value)}
                                        disabled={assigning}
                                    />
                                </div>

                                {/* Task Description */}
                                <div>
                                    <label className="block mb-2 text-sm font-medium text-gray-700">
                                        Task Description *
                                    </label>
                                    <textarea
                                        className={`w-full px-4 py-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-(--primary-color) focus:border-transparent transition-colors duration-200 ${
                                            assigning ? "bg-gray-100 cursor-not-allowed" : "bg-white border-gray-300"
                                        }`}
                                        placeholder="Describe the task details..."
                                        rows="3"
                                        value={taskDescription}
                                        onChange={(e) => setTaskDescription(e.target.value)}
                                        disabled={assigning}
                                    />
                                </div>

                                {/* Agent Selection */}
                                <div>
                                    <label className="block mb-2 text-sm font-medium text-gray-700">
                                        Assign To Agent *
                                    </label>
                                    <select 
                                        className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-(--primary-color) focus:border-transparent transition-colors duration-200 ${
                                            assigning ? "bg-gray-100 cursor-not-allowed" : "bg-white border-gray-300"
                                        }`}
                                        value={selectedAgent}
                                        onChange={(e) => setSelectedAgent(e.target.value)}
                                        disabled={assigning}
                                    >
                                        <option value="">Choose an agent...</option>
                                        {agents.map((agent) => (
                                            <option key={agent._id} value={agent._id}>
                                                {agent.firstName} {agent.lastName} • {agent.email}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Deadline */}
                                <div>
                                    <label className="block mb-2 text-sm font-medium text-gray-700">
                                        Deadline
                                    </label>
                                    <input
                                        type="datetime-local"
                                        className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-(--primary-color) focus:border-transparent transition-colors duration-200 ${
                                            assigning ? "bg-gray-100 cursor-not-allowed" : "bg-white border-gray-300"
                                        }`}
                                        value={taskDeadline}
                                        onChange={(e) => setTaskDeadline(e.target.value)}
                                        disabled={assigning}
                                        min={new Date().toISOString().slice(0, 16)}
                                    />
                                </div>

                                {/* Status (commented out but styled if you want to use it) */}
                                {/* <div>
                                    <label className="block mb-2 text-sm font-medium text-gray-700">
                                        Status
                                    </label>
                                    <div className="flex gap-3">
                                        {["pending", "in-progress", "completed"].map((status) => (
                                            <label key={status} className="flex items-center flex-1 cursor-pointer">
                                                <input
                                                    type="radio"
                                                    name="taskStatus"
                                                    value={status}
                                                    checked={taskStatus === status}
                                                    onChange={(e) => setTaskStatus(e.target.value)}
                                                    disabled={assigning}
                                                    className="hidden"
                                                />
                                                <div className={`flex-1 text-center px-4 py-3 rounded-lg border transition-colors duration-200 ${
                                                    taskStatus === status 
                                                        ? "border-(--primary-color) bg-blue-50 text-(--primary-color) font-medium" 
                                                        : "border-gray-300 bg-white text-gray-600 hover:bg-gray-50"
                                                }`}>
                                                    {status.split('-').map(word => 
                                                        word.charAt(0).toUpperCase() + word.slice(1)
                                                    ).join(' ')}
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </div> */}
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3 px-8 py-6 border-t border-gray-200 bg-gray-50 rounded-b-xl">
                            <button 
                                className="flex-1 px-4 py-3 text-sm font-medium text-gray-700 transition-colors bg-white border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50"
                                onClick={() => {
                                    setSelectedApplication(null);
                                    setSelectedAgent("");
                                    setTaskTitle("");
                                    setTaskDescription("");
                                    setTaskDeadline("");
                                    // setTaskStatus("pending");
                                }}
                                disabled={assigning}
                            >
                                Cancel
                            </button>
                            <button 
                                className={`flex-1 px-4 py-3 text-sm font-medium text-white rounded-lg cursor-pointer transition-colors ${
                                    selectedAgent && taskTitle && taskDescription && !assigning
                                        ? "bg-(--primary-color) hover:bg-(--secondary-color)"
                                        : "bg-gray-400 cursor-not-allowed"
                                }`}
                                onClick={assignApplication}
                                disabled={!selectedAgent || !taskTitle || !taskDescription || assigning}
                            >
                                {assigning ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <div className="w-4 h-4 border-2 border-white rounded-full border-t-transparent animate-spin"></div>
                                        Creating Task...
                                    </span>
                                ) : (
                                    "Create Task"
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}


            <PaginationSection
                pageCount={Math.ceil(applications.length / itemsPerPage)}
                onPageChange={handlePageChange}
                forcePage={currentPage - 1}
            />
        </PageWrapper>
    );
};

export default AdminAllApplications;
