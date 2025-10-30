import { useState, useEffect, useMemo } from "react";
import PageWrapper from "../../comoponents/PageWrapper";
import SummaryCards from "../../comoponents/common/SummaryCards";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import authRequestHandler from "../../helpers/authRequestHandler";
import { useNavigation } from "../../contexts/NavigationContext";

const AdminTasks = () => {
    const { navigate } = useNavigation();
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [filters, setFilters] = useState({
        status: "",
        assignedTo: ""
    });
    const [selectedTask, setSelectedTask] = useState(null);

    // Fetch tasks from API
    const fetchTasks = async () => {
        try {
            setLoading(true);
            setError("");
            const response = await authRequestHandler.get('/tasks');
            console.log("Fetched tasks:", response.data);
            setTasks(response.data.tasks || []);
        } catch (err) {
            console.error("Error fetching tasks:", err);
            setError("Failed to load tasks. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // Delete task function
    const deleteTask = async (taskId) => {
        if (!window.confirm("Are you sure you want to delete this task?")) return;
        
        try {
            await authRequestHandler.delete(`/task/${taskId}`);
            setTasks(prev => prev.filter(task => task._id !== taskId));
            if (selectedTask && selectedTask._id === taskId) {
                setSelectedTask(null);
            }
        } catch (err) {
            console.error("Error deleting task:", err);
            alert("Failed to delete task. Please try again.");
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Memoized filtered tasks
    const filteredTasks = useMemo(() => 
        tasks.filter(task => {
            if (filters.status && task.status !== filters.status) return false;
            if (filters.assignedTo && task.assignedTo._id !== filters.assignedTo) return false;
            return true;
        }),
        [tasks, filters]
    );

    // Memoized unique agents
    const agents = useMemo(() => {
        const agentMap = {};
        tasks.forEach(task => {
            if (task.assignedTo) {
                agentMap[task.assignedTo._id] = task.assignedTo;
            }
        });
        return Object.values(agentMap);
    }, [tasks]);

    // Memoized summary data for SummaryCards
    const summaryData = useMemo(() => [
        { 
            icon: "fa-solid fa-list-check", 
            count: tasks.length, 
            label: "Total Tasks" 
        },
        { 
            icon: "fa-regular fa-clock", 
            count: tasks.filter(task => task.status === 'pending').length, 
            label: "Pending" 
        },
        { 
            icon: "fa-solid fa-check", 
            count: tasks.filter(task => task.status === 'completed').length, 
            label: "Completed" 
        }
    ], [tasks]);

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

    if (loading) {
        return (
            <PageWrapper>
                <div className="flex items-center justify-center min-h-64">
                    <div className="text-center">
                        <div className="w-8 h-8 border-4 border-(--primary-color) border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-gray-600">Loading tasks...</p>
                    </div>
                </div>
            </PageWrapper>
        );
    }

    if (error) {
        return (
            <PageWrapper>
                <div className="flex items-center justify-center min-h-64">
                    <div className="text-center">
                        <FontAwesomeIcon icon="fa-solid fa-triangle-exclamation" className="mb-4 text-2xl text-red-500" />
                        <p className="mb-4 text-red-600">{error}</p>
                        <button 
                            onClick={fetchTasks}
                            className="px-4 py-2 bg-(--primary-color) text-white rounded-lg hover:opacity-90 transition-opacity"
                        >
                            Try Again
                        </button>
                    </div>
                </div>
            </PageWrapper>
        );
    }

    return (
        <PageWrapper className={"h-full"}>
            <div className="h-full">
                {/* Stats Cards - Responsive grid */}
                <div className="grid grid-cols-1 gap-4 mb-5 sm:grid-cols-3">
                    {summaryData.map((item, index) => (
                        <SummaryCards key={index} data={item} />
                    ))}
                </div>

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
                        
                        <div className="flex-1">
                            <label className="block mb-2 text-sm font-medium text-gray-700">Assigned To</label>
                            <select 
                                value={filters.assignedTo}
                                onChange={(e) => setFilters({...filters, assignedTo: e.target.value})}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-(--primary-color) focus:border-(--primary-color)"
                            >
                                <option value="">All Agents</option>
                                {agents.map(agent => (
                                    <option key={agent._id} value={agent._id}>
                                        {agent.firstName} {agent.lastName}
                                    </option>
                                ))}
                            </select>
                        </div>
                        
                        <div className="flex items-end">
                            <button 
                                onClick={() => setFilters({ status: "", assignedTo: "" })}
                                className="w-full px-4 py-2 text-sm font-medium text-gray-700 transition-colors bg-white border border-gray-300 rounded-lg hover:bg-gray-50 sm:w-auto"
                            >
                                Clear Filters
                            </button>
                        </div>
                    </div>
                </div>

                {/* Tasks Table */}
                <div className="relative p-4 pt-0 overflow-y-auto bg-white rounded-md shadow-sm min-h-[57%] min-w-fit max-h-100 sm:p-5">
                    <table className="w-full h-full max-h-full text-sm table-auto"> 
                        <thead className="sticky top-0 z-20 bg-white">
                            <tr className="text-xs border-b border-gray-200">
                                <th className="px-3 py-4 text-left sm:px-4 sm:py-5">TASK</th>
                                <th className="px-3 py-4 text-left sm:px-4 sm:py-5">ASSIGNED TO</th>
                                <th className="px-3 py-4 text-center sm:px-4 sm:py-5">STATUS</th>
                                <th className="px-3 py-4 text-left sm:px-4 sm:py-5">DEADLINE</th>
                                <th className="px-3 py-4 text-left sm:px-4 sm:py-5">CREATED</th>
                                <th className="px-3 py-4 text-center sm:px-4 sm:py-5">ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTasks.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="px-4 py-8 absolute top-[50%] left-[50%] translate-[-50%] text-center">
                                        <FontAwesomeIcon icon="fa-regular fa-folder-open" className="mb-3 text-3xl text-gray-400" />
                                        <p className="mb-1 text-gray-500">No tasks found</p>
                                        <p className="text-sm text-gray-400">
                                            {tasks.length === 0 
                                                ? "No tasks have been created yet." 
                                                : "No tasks match your current filters."}
                                        </p>
                                    </td>
                                </tr>
                            ) : (
                                filteredTasks.map((task) => (
                                    <tr 
                                        key={task._id}
                                        className="border-b border-gray-200 cursor-pointer hover:bg-(--accent-color) transition-colors duration-200"
                                        onClick={() => setSelectedTask(task)}
                                    >
                                        <td className="px-3 py-4 sm:px-4">
                                            <div className="min-w-0">
                                                <p className="font-semibold text-gray-900 truncate max-w-[150px] sm:max-w-[200px]">
                                                    {task.title}
                                                </p>
                                                <p className="text-xs text-gray-500 truncate max-w-[150px] sm:max-w-[200px]">
                                                    {task.description}
                                                </p>
                                                {task.relatedApplication && (
                                                    <p className="mt-1 text-xs text-gray-400">
                                                        {task.relatedApplication.fullName}
                                                    </p>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-3 py-4 sm:px-4">
                                            {task.assignedTo ? (
                                                <div className="flex items-center gap-2 sm:gap-3">
                                                    <div className="w-8 h-8 bg-(--primary-color) rounded-full flex items-center justify-center text-white text-xs font-medium flex-shrink-0">
                                                        {task.assignedTo.firstName?.[0]}{task.assignedTo.lastName?.[0]}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-(--secondary-color) font-semibold truncate max-w-[80px] sm:max-w-[120px]">
                                                            {task.assignedTo.firstName} {task.assignedTo.lastName}
                                                        </p>
                                                        <p className="text-xs text-gray-500 truncate max-w-[80px] sm:max-w-[120px]">
                                                            {task.assignedTo.email}
                                                        </p>
                                                    </div>
                                                </div>
                                            ) : (
                                                <span className="text-sm text-gray-400">Unassigned</span>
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
                                            <span className="text-sm text-gray-600 whitespace-nowrap">
                                                {formatDate(task.createdAt)}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="flex items-center justify-center gap-2">
                                                <button 
                                                    className="p-2 text-red-600 transition-colors duration-200 rounded-lg cursor-pointer hover:bg-red-50"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        deleteTask(task._id);
                                                    }}
                                                    title="Delete Task"
                                                >
                                                    <FontAwesomeIcon icon="fa-solid fa-trash" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                
                {/* Task Details Modal */}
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
                                            navigate(`/admin/application/${selectedTask.relatedApplication._id}`);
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

export default AdminTasks;