import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import PageWrapper from "../../comoponents/PageWrapper";
import PaginationSection from "../../comoponents/common/PaginationSection";
import { useEffect, useState } from "react";
import authRequestHandler from "../../helpers/authRequestHandler";

const AdminAgents = () => {
    const data = [...Array(50).keys()]; // Example: 50 items
    const itemsPerPage = 15;
    const [currentPage, setCurrentPage] = useState(0);

    const offset = currentPage * itemsPerPage;
    const currentItems = data.slice(offset, offset + itemsPerPage);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [agents, setAgents] = useState([]);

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

    const fetchAgents = async () => {
        try {
            setLoading(true);
            const res = await authRequestHandler.get(
                "/agents?page=1&limit=15"
            );
            setAgents(res.data.agents);
        } catch (err) {
            console.error("Error fetching applications", err);
            setError("Failed to fetch applications");
        } finally {
            setLoading(false);
        }
    }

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
                            {/* <th className="px-4 py-2 text-center">STATUS</th> */}
                            <th className="px-4 py-5 text-left">EMPLOYED</th>
                            <th className="px-4 py-2 text-left"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? 
                            <tr>
                                <td  className="absolute top-[50%] left-[50%] translate-[-50%]" colSpan="6">Loading...</td>
                            </tr>
                        : 
                            null
                        }
                        {error ? 
                            <tr>
                                <td  className="absolute top-[50%] left-[50%] translate-[-50%]" colSpan="6">{error}</td>
                            </tr>
                        : 
                            null
                        }
                        {/* Sample data, replace with actual data */}
                        {agents.length === 0 ?
                            <tr>
                                <td colSpan="6" className="px-4 py-8 absolute top-[50%] left-[50%] translate-[-50%] text-center">
                                    <FontAwesomeIcon icon="fa-solid fa-user-tie" className="mb-3 text-3xl text-gray-400" />
                                    <p className="mb-1 text-gray-500">No agents found</p>
                                    <p className="text-sm text-gray-400">
                                        No agents have been formed yet.
                                    </p>
                                </td>
                            </tr>
                        :
                        agents.map((agent, index) => (
                            <tr key={index} className="border-b border-gray-200 cursor-pointer hover:bg-(--accent-color) transition-colors duration-200">
                                <td className="px-4 py-2">{agent._id}</td>
                                <td className="flex items-center gap-3 p-4">
                                    <img src="..\src\assets\default-applicant.jpg" width={35} height={35} className="rounded-md" />
                                    <div>
                                        <p className="text-(--secondary-color) font-semibold">{`${agent.firstName} ${agent.lastName}`}</p>
                                        <p className="text-xs text-gray-500">{agent.email}</p>
                                    </div>
                                </td>
                                <td className="px-4 py-2">{agent.position}</td>
                                {/* <td className="px-4 py-2"><p className="py-1 px-2 text-[10px] bg-green-600 text-white text-center uppercase w-fit mx-auto rounded-sm">Approved</p></td> */}
                                <td className="px-4 py-2">{formatDate(agent.createdAt)}</td>
                                <td className="px-4 py-2"> Edit</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <button className="px-5 py-3 bg-(--primary-color) text-white fixed bottom-25 right-20 rounded-md shadow-lg cursor-pointer flex gap-3 items-center justify-center text-sm"><FontAwesomeIcon icon={"fa-solid fa-plus"} /> Add Agent</button>
            </div>
            <PaginationSection
                pageCount={Math.ceil(agents.length / itemsPerPage)}
                onPageChange={handlePageChange}
                forcePage={currentPage}
            />
        </PageWrapper>
    )
}

export default AdminAgents;