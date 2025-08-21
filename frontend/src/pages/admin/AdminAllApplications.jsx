import { useEffect, useState } from "react";
// import PaginatedItems from "../../comoponents/common/PaginationSection";
import PageWrapper from "../../comoponents/PageWrapper";
import PaginationSection from "../../comoponents/common/PaginationSection";
import authUserRequest from "../../helpers/authRequestHandler";
import BASE_URL from "../../utils/config";

const AdminAllApplications = () => {
    const data = [...Array(50).keys()]; // Example: 50 items
    const itemsPerPage = 15;
    const [currentPage, setCurrentPage] = useState(0);

    const offset = currentPage * itemsPerPage;
    const currentItems = data.slice(offset, offset + itemsPerPage);
    
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [applications, setApplications] = useState([]);

    const statusColor = {
        "pending": "bg-[#57606E]",
        "approved": "bg-[#53AC57]",
        "rejected": "bg-red-400"
    }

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

    // Example usage:
    const createdAt = "2025-08-17T15:43:12.345Z";
    console.log(formatDate(createdAt)); 
    // 👉 "Aug 17, 2025"


    const fetchApplications = async () => {
        try {
            setLoading(true);
            const res = await authUserRequest.get(
                "/applications/all?page=1&limit=15"
        );
            setApplications(res.data.applications);
        } catch (err) {
            console.error("Error fetching applications", err);
            setError("Failed to fetch applications");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        // const controller = new AbortController();

        // setTimeout(() => {
        fetchApplications();
        // }, 5000)
        // return () => controller.abort();
    }, [currentPage]);

    // if (loading) return <p>Loading...</p>;
    // if (error) return <p>{error}</p>;
    return (
        <PageWrapper className={"h-full"}>
            <div className="relative overflow-y-auto min-h-[90%] max-h-100 min-w-full bg-white shadow-sm p-5 pt-0 rounded-md">
                <table className="w-full h-full max-h-full text-sm table-auto"> 
                    <thead className="sticky top-0 bg-white">
                        <tr className="text-xs border-b border-gray-200">
                            <th className="px-4 py-5 text-left">APPLICATION ID</th>
                            <th className="px-4 py-5 text-left">APPLICANT</th>
                            <th className="px-4 py-5 text-left">COLLEGE</th>
                            <th className="px-4 py-5 text-center">STATUS</th>
                            <th className="px-4 py-5 text-left">DATE</th>
                            <th className="px-4 py-5 text-left"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? <div className="absolute top-[50%] left-[50%] translate-[-50%]">Loading...</div> : null}
                        {error ? <div className="absolute top-[50%] left-[50%] translate-[-50%]">{error}</div> : null}
                        {applications.map((application, index) => (
                            <tr key={index} className="border-b border-gray-200 cursor-pointer hover:bg-(--accent-color) transition-colors duration-200">
                                <td className="px-4 py-2">{application._id}</td>
                                <td className="flex items-center gap-3 p-4">
                                    <img src={`${BASE_URL + application.passportPhoto}`} width={35} height={35} className="rounded-md" />
                                    <div>
                                        <p className="text-(--secondary-color) font-semibold">{application.fullName}</p>
                                        <p className="text-xs text-gray-500">{application.email}</p>
                                    </div>
                                </td>
                                <td className="px-4 py-2">{application.preferredCountry}</td>
                                <td className="px-4 py-2"><p className={`py-1 px-2 text-[10px] ${statusColor[application.status]} text-white text-center uppercase w-fit mx-auto rounded-sm`}>{application.status}</p></td>
                                <td className="px-4 py-2">{formatDate(application.createdAt)}</td>
                                <td className="py-2 px-4 hover:text-(--primary-color) hover:underline"> Assign</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <PaginationSection
                pageCount={Math.ceil(applications.length / itemsPerPage)}
                onPageChange={handlePageChange}
                forcePage={currentPage}
            />
        </PageWrapper>
    )
}

export default AdminAllApplications;