import { useEffect, useState } from "react";
import PageWrapper from "../../comoponents/PageWrapper";
import PaginationSection from "../../comoponents/common/PaginationSection";
import authRequestHandler from "../../helpers/authRequestHandler";
import { useNavigation } from "../../contexts/NavigationContext";
import ApplicationsSkeleton from "../../comoponents/common/ApplicationsSkeleton";
import BASE_URL from "../../utils/config";
import ThumbnailImage from "../../comoponents/common/ThumbnailImage";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const AdminAssignedApplications = () => {
    const { navigate } = useNavigation();
    const itemsPerPage = 15;
    const [currentPage, setCurrentPage] = useState(0);

    const offset = currentPage * itemsPerPage;
    
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [applications, setApplications] = useState([]);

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
                "/applications/assigned?page=1&limit=15"
            );
            setApplications(res.data.applications);
        } catch (err) {
            console.error("Error fetching applications", err);
            setError("Failed to fetch applications");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApplications();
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
                                        No applications have been assigned yet.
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
            <PaginationSection
                pageCount={Math.ceil(applications.length / itemsPerPage)}
                onPageChange={handlePageChange}
                forcePage={currentPage - 1}
            />
        </PageWrapper>
    )
}

export default AdminAssignedApplications;