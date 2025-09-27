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

    const currentItems = applications.slice(offset, offset + itemsPerPage);

    const statusColor = {
        "pending": "bg-[#57606E]",
        "approved": "bg-[#53AC57]",
        "rejected": "bg-red-400"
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
        if (!selectedApplication || !selectedAgent) return;
        try {
            setAssigning(true);
            await authRequestHandler.put(`/application/${selectedApplication}/assign`, {
                agentId: selectedAgent,
            });
            setSelectedApplication(null);
            setSelectedAgent("");
            fetchApplications(); // refresh list
            toast.success("Application assigned successfully");
        } catch (err) {
            console.error("Error assigning application", err);
            toast.error("Failed to assign application");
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
                            <th className="px-4 py-5 text-left">DATE</th>
                            <th className="px-4 py-5 text-left">ASSIGNED TO</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading && Array.from({ length: 10 }).map((_, index) => (
                            <ApplicationsSkeleton key={index} />
                          )) 
                        }
                        {error && (
                            <tr><td className="absolute top-[50%] left-[50%] translate-[-50%]">{error}</td></tr>
                        )}
                        {currentItems.map((application, index) => (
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
                                    <span className="font-medium text-gray-700">
                                        {application.preferredCountry}
                                    </span>
                                </td>
                                <td className="px-4 py-2">
                                    <div className="flex justify-center">
                                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] text-white font-medium uppercase tracking-wide ${statusColor[application.status]}`}>
                                            {application.status}
                                        </span>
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
                    <div className="w-full max-w-md overflow-hidden bg-white shadow-xl rounded-2xl">
                        {/* Header Section */}
                        <div className="px-6 py-8 text-center bg-gradient-to-t from-white to-(--accent-color)">
                            <div className="flex justify-center mb-4">
                                <div className="flex items-center justify-center w-16 h-16 bg-white border-4 border-blue-100 rounded-full shadow-sm">
                                    <FontAwesomeIcon 
                                        icon="fa-solid fa-user-tie" 
                                        className="text-2xl text-(--primary-color)" 
                                    />
                                </div>
                            </div>
                            <h3 className="mb-2 text-2xl font-bold text-gray-900">Assign to Agent</h3>
                            <p className="text-sm leading-relaxed text-gray-600">
                                Assign this application to an agent as a task
                            </p>
                        </div>

                        {/* Content Section */}
                        <div className="px-6 py-6">
                            <div className="mb-6">
                                <label className="block mb-2 text-sm font-medium text-gray-700">
                                    Select Agent
                                </label>
                                <select 
                                    className="w-full px-4 py-3 transition-all duration-200 bg-white border border-gray-300 rounded-lg appearance-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                            
                            {/* Action Buttons */}
                            <div className="flex gap-3">
                                <button 
                                    className="flex-1 px-4 py-3 font-medium text-gray-700 transition-all duration-200 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                                    onClick={() => {
                                        setSelectedApplication(null);
                                        setSelectedAgent("");
                                    }}
                                    disabled={assigning}
                                >
                                    Cancel
                                </button>
                                <button 
                                    className={`flex-1 px-4 py-3 text-white font-medium rounded-lg transition-all duration-200 ${
                                        selectedAgent && !assigning 
                                            ? "bg-(--primary-color) cursor-pointer hover:opacity-80 active:scale-95" 
                                            : "bg-gray-300 cursor-not-allowed"
                                    }`}
                                    onClick={assignApplication}
                                    disabled={!selectedAgent || assigning}
                                >
                                    {assigning ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <div className="w-4 h-4 border-2 border-white rounded-full border-t-transparent animate-spin"></div>
                                            Assigning...
                                        </span>
                                    ) : (
                                        "Assign"
                                    )}
                                </button>
                            </div>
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
