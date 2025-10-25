import { useState, useEffect, useMemo } from "react";
import PageWrapper from "../../comoponents/PageWrapper";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import authRequestHandler from "../../helpers/authRequestHandler";
import { useNavigation } from "../../contexts/NavigationContext";

const AgentTasks = () => {
    const { navigate } = useNavigation();
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [filters, setFilters] = useState({
        status: ""
    });
    const [selectedTask, setSelectedTask] = useState(null); // For task preview popup

    // Fetch tasks assigned to the current agent
    const fetchTasks = async () => {
        try {
            setLoading(true);
            setError("");
            // This endpoint should return tasks assigned to the logged-in agent
            const response = await authRequestHandler.get('/tasks');
            setTasks(response.data.tasks || []);
            console.log("Fetched tasks:", response.data.tasks);
        } catch (err) {
            console.error("Error fetching tasks:", err);
            setError("Failed to load your tasks. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Filter tasks based on current filters
    const filteredTasks = useMemo(() => 
        tasks.filter(task => {
            if (filters.status && task.status !== filters.status) return false;
            return true;
        }),
        [tasks, filters]
    );

    // Status badge styling
    const getStatusBadge = (status) => {
        const statusConfig = {
            pending: { color: "bg-yellow-100 text-yellow-800 border-yellow-200", icon: "fa-regular fa-clock" },
            "in-progress": { color: "bg-blue-100 text-blue-800 border-blue-200", icon: "fa-solid fa-play" },
            completed: { color: "bg-green-100 text-green-800 border-green-200", icon: "fa-solid fa-check" }
        };
        
        const config = statusConfig[status] || statusConfig.pending;
        
        return (
            <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full border ${config.color}`}>
                <FontAwesomeIcon icon={config.icon} className="text-xs" />
                {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
            </span>
        );
    };

    // Format date
    const formatDate = (dateString) => {
        if (!dateString) return "No deadline";
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    // Check if deadline is overdue
    const isOverdue = (deadline) => {
        if (!deadline) return false;
        return new Date(deadline) < new Date();
    };

    // Update task status
    const updateTaskStatus = async (taskId, newStatus) => {
        console.log(`Updating task ${taskId} to status: ${newStatus}`);
        try {
            await authRequestHandler.put(`/task/${taskId}`, { status: newStatus });
            // Refresh tasks after update
            fetchTasks();
        } catch (err) {
            console.error("Error updating task:", err);
            setError("Failed to update task status");
        }
    };

    if (loading) {
        return (
            <PageWrapper>
                <div className="flex items-center justify-center min-h-64">
                    <div className="text-center">
                        <div className="w-8 h-8 border-4 border-(--primary-color) border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-gray-600">Loading your tasks...</p>
                    </div>
                </div>
            </PageWrapper>
        );
    }

    return (
        <PageWrapper>
            <div className="">
                {/* Filters */}
                <div className="p-4 mb-5 bg-white rounded-lg shadow-sm sm:p-6">
                    <div className="flex flex-col gap-4 sm:flex-row">
                        <div className="flex-1">
                            <label className="block mb-2 text-sm font-medium text-gray-700">Status</label>
                            <select 
                                value={filters.status}
                                onChange={(e) => setFilters({...filters, status: e.target.value})}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-(--primary-color) focus:border-(--primary-color)"
                            >
                                <option value="">All Status</option>
                                <option value="pending">Pending</option>
                                <option value="in-progress">In Progress</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>
                        
                        <div className="flex items-end">
                            <button 
                                onClick={() => setFilters({ status: "" })}
                                className="w-full px-4 py-2 text-sm font-medium text-gray-700 transition-colors bg-white border border-gray-300 rounded-lg hover:bg-gray-50 sm:w-auto"
                            >
                                Clear Filters
                            </button>
                        </div>
                    </div>
                </div>

                {/* Tasks Table */}
                <div className="relative overflow-y-auto min-h-[90%] max-h-100 min-w-full bg-white shadow-sm p-4 pt-0 rounded-md sm:p-5">
                    <table className="w-full h-full max-h-full text-sm table-auto"> 
                        <thead className="sticky top-0 z-20 bg-white">
                            <tr className="text-xs border-b border-gray-200">
                                <th className="px-3 py-4 text-left sm:px-4 sm:py-5">TASK</th>
                                <th className="px-3 py-4 text-left sm:px-4 sm:py-5">APPLICATION</th>
                                <th className="px-3 py-4 text-center sm:px-4 sm:py-5">STATUS</th>
                                <th className="px-3 py-4 text-left sm:px-4 sm:py-5">DEADLINE</th>
                                <th className="px-3 py-4 text-left sm:px-4 sm:py-5">ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTasks.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-4 py-8 text-center">
                                        <FontAwesomeIcon icon="fa-solid fa-inbox" className="mb-3 text-3xl text-gray-400" />
                                        <p className="mb-1 text-gray-500">No tasks found</p>
                                        <p className="text-sm text-gray-400">
                                            {tasks.length === 0 ? "You don't have any assigned tasks yet." : "No tasks match your current filters."}
                                        </p>
                                    </td>
                                </tr>
                            ) : (
                                filteredTasks.map((task) => (
                                    <tr 
                                        key={task._id}
                                        className="border-b border-gray-200 hover:bg-(--accent-color) cursor-pointer transition-colors duration-200"
                                        onClick={() => setSelectedTask(task)} // Open preview on row click
                                    >
                                        <td className="px-3 py-4 sm:px-4">
                                            <div className="min-w-0">
                                                <p className="font-semibold text-gray-900 truncate max-w-[150px] sm:max-w-[200px]">
                                                    {task.title}
                                                </p>
                                                <p className="text-xs text-gray-500 truncate max-w-[150px] sm:max-w-[200px]">
                                                    {task.description}
                                                </p>
                                            </div>
                                        </td>
                                        <td className="px-3 py-4 sm:px-4">
                                            {task.relatedApplication ? (
                                                <div className="min-w-0">
                                                    <p className="text-(--secondary-color) font-semibold truncate max-w-[120px] sm:max-w-[150px]">
                                                        {task.relatedApplication.fullName || "N/A"}
                                                    </p>
                                                    <p className="text-xs text-gray-500 truncate max-w-[120px] sm:max-w-[150px]">
                                                        {task.relatedApplication.email || "N/A"}
                                                    </p>
                                                </div>
                                            ) : (
                                                <span className="text-sm text-gray-400">No application</span>
                                            )}
                                        </td>
                                        <td className="px-3 py-4 sm:px-4">
                                            <div className="flex justify-center">
                                                {getStatusBadge(task.status)}
                                            </div>
                                        </td>
                                        <td className="px-3 py-4 sm:px-4">
                                            <div className="flex items-center gap-2">
                                                <FontAwesomeIcon 
                                                    icon="fa-regular fa-calendar" 
                                                    className={`text-sm ${
                                                        isOverdue(task.deadline) ? "text-red-500" : "text-gray-400"
                                                    }`} 
                                                />
                                                <span className={`text-gray-600 whitespace-nowrap text-sm ${
                                                    isOverdue(task.deadline) ? "text-red-600 font-medium" : ""
                                                }`}>
                                                    {formatDate(task.deadline)}
                                                    {isOverdue(task.deadline) && (
                                                        <span className="ml-1 text-xs text-red-500">(Overdue)</span>
                                                    )}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-3 py-4 sm:px-4">
                                            <div className="flex flex-col gap-2 sm:flex-row sm:gap-1">
                                                {task.status !== "completed" && (
                                                    <>
                                                        {task.status === "pending" && (
                                                            <button
                                                                onClick={(e) => {
                                                                    e.stopPropagation(); // Prevent row click
                                                                    updateTaskStatus(task._id, "in-progress");
                                                                }}
                                                                className="px-3 py-1 text-xs font-medium text-white duration-200 border border-blue-200 rounded cursor-pointer bg-(--primary-color) hover:bg-(--secondary-color)"
                                                            >
                                                                Start
                                                            </button>
                                                        )}
                                                        {task.status === "in-progress" && (
                                                            <button
                                                                onClick={(e) => {
                                                                    e.stopPropagation(); // Prevent row click
                                                                    updateTaskStatus(task._id, "completed");
                                                                }}
                                                                className="px-3 py-1 text-xs font-medium text-green-600 transition-colors border border-green-200 rounded cursor-pointer bg-green-50 hover:bg-green-100"
                                                            >
                                                                Complete
                                                            </button>
                                                        )}
                                                    </>
                                                )}
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation(); // Prevent row click
                                                        // Navigate to application details
                                                        if (task.relatedApplication) {
                                                            navigate(`/agent/application/${task.relatedApplication._id}`);
                                                        }
                                                    }}
                                                    className="px-3 py-1 text-xs font-medium text-(--primary-color) border-2 rounded cursor-pointer hover:bg-(--primary-color) hover:text-white hover:opacity-80 duration-200"
                                                >
                                                    View Application
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Task Preview Popup */}
                {selectedTask && (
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
                                            <h3 className="text-xl font-bold text-gray-800">Task Details</h3>
                                            <p className="mt-1 text-sm text-gray-600">Complete task information</p>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => setSelectedTask(null)}
                                        className="p-2 text-gray-400 transition-colors duration-200 cursor-pointer hover:text-gray-600"
                                    >
                                        <FontAwesomeIcon icon="fa-solid fa-xmark" className="text-lg" />
                                    </button>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="px-8 py-6 max-h-[60vh] overflow-y-auto">
                                <div className="space-y-8">
                                    {/* Task Title & Description */}
                                    <div>
                                        <h4 className="mb-2 text-lg font-semibold text-gray-800">{selectedTask.title}</h4>
                                        <p className="leading-relaxed text-gray-600">{selectedTask.description}</p>
                                    </div>

                                    {/* Task Details Grid */}
                                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                        {/* Status */}
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">Status</label>
                                            <div className="flex justify-start">
                                                {getStatusBadge(selectedTask.status)}
                                            </div>
                                        </div>

                                        {/* Deadline */}
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">Deadline</label>
                                            <div className="flex items-center gap-2">
                                                <FontAwesomeIcon 
                                                    icon="fa-regular fa-calendar" 
                                                    className={`text-sm ${
                                                        isOverdue(selectedTask.deadline) ? "text-red-500" : "text-gray-400"
                                                    }`} 
                                                />
                                                <span className={`text-gray-600 text-sm ${
                                                    isOverdue(selectedTask.deadline) ? "text-red-600 font-medium" : ""
                                                }`}>
                                                    {formatDate(selectedTask.deadline)}
                                                    {isOverdue(selectedTask.deadline) && (
                                                        <span className="ml-1 text-xs text-red-500">(Overdue)</span>
                                                    )}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Created Date */}
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">Created</label>
                                            <div className="flex items-center gap-2">
                                                <FontAwesomeIcon icon="fa-regular fa-calendar-plus" className="text-sm text-gray-400" />
                                                <span className="text-sm text-gray-600">{formatDate(selectedTask.createdAt)}</span>
                                            </div>
                                        </div>

                                        {/* Last Updated */}
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">Last Updated</label>
                                            <div className="flex items-center gap-2">
                                                <FontAwesomeIcon icon="fa-regular fa-calendar-check" className="text-sm text-gray-400" />
                                                <span className="text-sm text-gray-600">{formatDate(selectedTask.updatedAt)}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Related Application */}
                                    {selectedTask.relatedApplication && (
                                        <div>
                                            <label className="block mb-2 text-sm font-medium text-gray-700">Related Application</label>
                                            <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                                                <p className="font-semibold text-gray-800">{selectedTask.relatedApplication.fullName || "N/A"}</p>
                                                <p className="mt-1 text-sm text-gray-600">{selectedTask.relatedApplication.email || "N/A"}</p>
                                                <p className="mt-1 text-sm text-gray-500">
                                                    Preferred Country: {selectedTask.relatedApplication.preferredCountry || "N/A"}
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    Course: {selectedTask.relatedApplication.preferredCourse || "N/A"}
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3 px-8 py-6 border-t border-gray-200 bg-gray-50 rounded-b-xl">
                                <button 
                                    className="flex-1 px-4 py-3 text-sm font-medium text-gray-700 transition-colors bg-white border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50"
                                    onClick={() => setSelectedTask(null)}
                                >
                                    Close
                                </button>
                                {selectedTask.relatedApplication && (
                                    <button 
                                        className="flex-1 px-4 py-3 text-sm font-medium text-white bg-(--primary-color) rounded-lg hover:bg-(--secondary-color) cursor-pointer transition-colors"
                                        onClick={() => {
                                            navigate(`/agent/application/${selectedTask.relatedApplication._id}`);
                                            setSelectedTask(null);
                                        }}
                                    >
                                        View Full Application
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </PageWrapper>
    );
};

export default AgentTasks;