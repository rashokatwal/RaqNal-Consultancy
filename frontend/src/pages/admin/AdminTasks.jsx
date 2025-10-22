import { useState, useEffect, useMemo } from "react";
import PageWrapper from "../../comoponents/PageWrapper";
import SummaryCards from "../../comoponents/common/SummaryCards";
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
    const agents = useMemo(() => 
        [...new Set(tasks
            .filter(task => task.assignedTo)
            .map(task => task.assignedTo)
        )],
        [tasks]
    );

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
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTasks.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="px-4 py-8 absolute top-[50%] left-[50%] translate-[-50%] text-center">
                                        <FontAwesomeIcon icon="fa-regular fa-folder-open" className="mb-3 text-3xl text-gray-400" />
                                        <p className="mb-1 text-gray-500">No tasks found</p>
                                        <p className="text-sm text-gray-400">
                                            No tasks have been created yet.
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