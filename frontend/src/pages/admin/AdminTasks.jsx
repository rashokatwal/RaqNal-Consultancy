import { useState, useEffect } from "react";
import PageWrapper from "../../comoponents/PageWrapper";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import authRequestHandler from "../../helpers/authRequestHandler";

const AdminTasks = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [filters, setFilters] = useState({
        status: "",
        assignedTo: ""
    });

    // Fetch tasks from API
    const fetchTasks = async () => {
        try {
            setLoading(true);
            setError("");
            const response = await authRequestHandler.get('/tasks');
            setTasks(response.data.tasks || []);
        } catch (err) {
            console.error("Error fetching tasks:", err);
            setError("Failed to load tasks. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Filter tasks based on current filters
    const filteredTasks = tasks.filter(task => {
        if (filters.status && task.status !== filters.status) return false;
        if (filters.assignedTo && task.assignedTo._id !== filters.assignedTo) return false;
        return true;
    });

    // Get unique agents for filter
    const agents = [...new Set(tasks
        .filter(task => task.assignedTo)
        .map(task => task.assignedTo)
    )];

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
        <PageWrapper>
            <div className="pb-6">
                {/* Header Section */}
                {/* <div className="flex flex-col gap-4 mb-8 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Task Management</h1>
                        <p className="mt-2 text-gray-600">Manage and monitor all assigned tasks</p>
                    </div>
                    <button 
                        onClick={fetchTasks}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 transition-colors bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                        <FontAwesomeIcon icon="fa-solid fa-rotate" />
                        Refresh
                    </button>
                </div> */}

                {/* Stats Cards */}
                <div className="grid grid-cols-1 gap-4 mb-5 md:grid-cols-3">
                    <div className="p-6 bg-white rounded-lg shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                                <FontAwesomeIcon icon="fa-solid fa-list-check" className="text-blue-600" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-600">Total Tasks</p>
                                <p className="text-2xl font-bold text-gray-900">{tasks.length}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="p-6 bg-white rounded-lg shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-yellow-100 rounded-lg">
                                <FontAwesomeIcon icon="fa-regular fa-clock" className="text-yellow-600" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-600">Pending</p>
                                <p className="text-2xl font-bold text-gray-900">
                                    {tasks.filter(task => task.status === 'pending').length}
                                </p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="p-6 bg-white rounded-lg shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-100 rounded-lg">
                                <FontAwesomeIcon icon="fa-solid fa-check" className="text-green-600" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-600">Completed</p>
                                <p className="text-2xl font-bold text-gray-900">
                                    {tasks.filter(task => task.status === 'completed').length}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="p-6 mb-5 bg-white rounded-lg shadow-sm">
                    {/* <h3 className="mb-4 text-lg font-semibold text-gray-900">Filters</h3> */}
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
                                className="px-4 py-2 text-sm font-medium text-gray-700 transition-colors bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                            >
                                Clear Filters
                            </button>
                        </div>
                    </div>
                </div>

                {/* Tasks Table */}
                <div className="relative overflow-y-auto min-h-[90%] max-h-100 min-w-full bg-white shadow-sm p-5 pt-0 rounded-md">
                    <table className="w-full h-full max-h-full text-sm table-auto"> 
                        <thead className="sticky top-0 z-20 bg-white">
                            <tr className="text-xs border-b border-gray-200">
                                <th className="px-4 py-5 text-left">TASK</th>
                                <th className="px-4 py-5 text-left">ASSIGNED TO</th>
                                <th className="px-4 py-5 text-center">STATUS</th>
                                <th className="px-4 py-5 text-left">DEADLINE</th>
                                <th className="px-4 py-5 text-left">CREATED</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading && Array.from({ length: 10 }).map((_, index) => (
                                <tr key={index} className="border-b border-gray-200">
                                    <td colSpan="5" className="px-4 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-gray-200 rounded animate-pulse"></div>
                                            <div className="space-y-2">
                                                <div className="w-32 h-4 bg-gray-200 rounded animate-pulse"></div>
                                                <div className="w-24 h-3 bg-gray-200 rounded animate-pulse"></div>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {error && (
                                <tr>
                                    <td colSpan="5" className="absolute top-[50%] left-[50%] translate-[-50%] text-center py-8">
                                        <FontAwesomeIcon icon="fa-solid fa-triangle-exclamation" className="mb-2 text-xl text-red-500" />
                                        <p className="text-red-600">{error}</p>
                                    </td>
                                </tr>
                            )}
                            {filteredTasks.length === 0 && !loading && !error ? (
                                <tr>
                                    <td colSpan="5" className="px-4 py-8 text-center">
                                        <FontAwesomeIcon icon="fa-solid fa-inbox" className="mb-3 text-3xl text-gray-400" />
                                        <p className="mb-1 text-gray-500">No tasks found</p>
                                        <p className="text-sm text-gray-400">
                                            {tasks.length === 0 ? "No tasks have been created yet." : "No tasks match your current filters."}
                                        </p>
                                    </td>
                                </tr>
                            ) : (
                                filteredTasks.map((task) => (
                                    <tr 
                                        key={task._id}
                                        className="border-b border-gray-200 cursor-pointer hover:bg-(--accent-color) transition-colors duration-200"
                                        onClick={() => {
                                            // You can add task detail view or edit functionality here
                                            console.log("Task clicked:", task);
                                        }}
                                    >
                                        <td className="px-4 py-4">
                                            <div className="min-w-0">
                                                <p className="font-semibold text-gray-900 truncate max-w-[200px]">
                                                    {task.title}
                                                </p>
                                                <p className="text-xs text-gray-500 truncate max-w-[200px]">
                                                    {task.description}
                                                </p>
                                                {task.relatedApplication && (
                                                    <p className="mt-1 text-xs text-gray-400">
                                                        App: {task.relatedApplication.title}
                                                    </p>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-4 py-4">
                                            {task.assignedTo ? (
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 bg-(--primary-color) rounded-full flex items-center justify-center text-white text-xs font-medium">
                                                        {task.assignedTo.firstName?.[0]}{task.assignedTo.lastName?.[0]}
                                                    </div>
                                                    <div className="min-w-0">
                                                        <p className="text-(--secondary-color) font-semibold truncate max-w-[120px]">
                                                            {task.assignedTo.firstName} {task.assignedTo.lastName}
                                                        </p>
                                                        <p className="text-xs text-gray-500 truncate max-w-[120px]">
                                                            {task.assignedTo.email}
                                                        </p>
                                                    </div>
                                                </div>
                                            ) : (
                                                <span className="text-sm text-gray-400">Unassigned</span>
                                            )}
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="flex justify-center">
                                                {getStatusBadge(task.status)}
                                            </div>
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="flex items-center gap-2">
                                                <FontAwesomeIcon 
                                                    icon="fa-regular fa-calendar" 
                                                    className={`text-sm ${
                                                        isOverdue(task.deadline) ? "text-red-500" : "text-gray-400"
                                                    }`} 
                                                />
                                                <span className={`text-gray-600 whitespace-nowrap ${
                                                    isOverdue(task.deadline) ? "text-red-600 font-medium" : ""
                                                }`}>
                                                    {formatDate(task.deadline)}
                                                    {isOverdue(task.deadline) && (
                                                        <span className="ml-1 text-xs text-red-500">(Overdue)</span>
                                                    )}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-4">
                                            <span className="text-gray-600 whitespace-nowrap">
                                                {formatDate(task.createdAt)}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </PageWrapper>
    );
};

export default AdminTasks;