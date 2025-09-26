import { useEffect, useState } from "react";
import PageWrapper from "../../comoponents/PageWrapper";
import PaginationSection from "../../comoponents/common/PaginationSection";
import authRequestHandler from "../../helpers/authRequestHandler";
import { useNavigation } from "../../contexts/NavigationContext";
import ApplicationsSkeleton from "../../comoponents/common/ApplicationsSkeleton";
import BASE_URL from "../../utils/config";
import ThumbnailImage from "../../comoponents/common/ThumbnailImage";

const AdminAssignedApplications = () => {
    const { navigate } = useNavigation();
    const itemsPerPage = 15;
    const [currentPage, setCurrentPage] = useState(0);

    const offset = currentPage * itemsPerPage;
    
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [applications, setApplications] = useState([]);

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
            <div className="overflow-y-auto min-h-[90%] max-h-100 min-w-full bg-white shadow-sm p-5 pt-0 rounded-md">
                <table className="w-full h-full max-h-full text-sm table-auto"> 
                    <thead className="sticky top-0 bg-white">
                        <tr className="text-xs border-b border-gray-200">
                            <th className="px-4 py-5 text-left">APPLICATION ID</th>
                            <th className="px-4 py-5 text-left">APPLICANT</th>
                            <th className="px-4 py-5 text-left">COLLEGE</th>
                            <th className="px-4 py-5 text-center">STATUS</th>
                            <th className="px-4 py-5 text-left">DATE</th>
                            <th className="px-4 py-5 text-left">Agent</th>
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
                                <td className="px-4 py-2">{application._id}</td>
                                <td className="flex items-center gap-3 p-4">
                                    {/* <img src={`${BASE_URL + application.files.passportPhoto}`} width={35} height={35} className="rounded-md" /> */}
                                    <ThumbnailImage 
                                        filename={application.files?.passportPhotoThumbnail} 
                                        applicantId={application._id} 
                                    />
                                    <div>
                                        <p className="text-(--secondary-color) font-semibold">{application.fullName}</p>
                                        <p className="text-xs text-gray-500">{application.email}</p>
                                    </div>
                                </td>
                                <td className="px-4 py-2">{application.preferredCountry}</td>
                                <td className="px-4 py-2">
                                    <p className={`py-1 px-2 text-[10px] ${statusColor[application.status]} text-white text-center uppercase w-fit mx-auto rounded-sm`}>
                                        {application.status}
                                    </p>
                                </td>
                                <td className="px-4 py-2">{formatDate(application.createdAt)}</td>
                                <td className="px-4 py-2">
                                    <div>
                                        <p className="text-(--secondary-color) font-semibold">{application.assignedTo.firstName + " " + application.assignedTo.lastName}</p>
                                        <p className="text-xs text-gray-500">{application.assignedTo.email}</p>
                                    </div>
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