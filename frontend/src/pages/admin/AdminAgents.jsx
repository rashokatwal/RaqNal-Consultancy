import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import PageWrapper from "../../comoponents/PageWrapper";
import PaginationSection from "../../comoponents/common/PaginationSection";
import { useState } from "react";

const AdminAgents = () => {
    const data = [...Array(50).keys()]; // Example: 50 items
    const itemsPerPage = 15;
    const [currentPage, setCurrentPage] = useState(0);

    const offset = currentPage * itemsPerPage;
    const currentItems = data.slice(offset, offset + itemsPerPage);

    const handlePageChange = ({ selected }) => {
        setCurrentPage(selected);
    };
    return (
        <PageWrapper className={"h-full"}>
            <div className="overflow-y-auto min-h-[90%] max-h-100 min-w-full bg-white shadow-sm p-5 pt-0 rounded-md">
                <table className="w-full table-auto text-sm h-full max-h-full">
                    <thead className="sticky top-0 bg-white">
                        <tr className="border-b border-gray-200 text-xs">
                            <th className="text-left py-5 px-4">AGENT ID</th>
                            <th className="text-left py-5 px-4">AGENT</th>
                            <th className="text-left py-5 px-4">POSITION</th>
                            {/* <th className="text-center py-2 px-4">STATUS</th> */}
                            <th className="text-left py-5 px-4">EMPLOYED</th>
                            <th className="text-left py-2 px-4"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* Sample data, replace with actual data */}
                        {Array.from({ length: 10 }).map((_, index) => (
                            <tr key={index} className="border-b border-gray-200 cursor-pointer hover:bg-(--accent-color) transition-colors duration-200">
                                <td className="py-2 px-4">AG-{index + 1}</td>
                                <td className="p-4 flex items-center gap-3">
                                    <img src="..\src\assets\default-applicant.jpg" width={35} height={35} className="rounded-md" />
                                    <div>
                                        <p className="text-(--secondary-color) font-semibold">Agent {index + 1}</p>
                                        <p className="text-gray-500 text-xs">agent{index + 1}@abc.xyz</p>
                                    </div>
                                </td>
                                <td className="py-2 px-4">Manager</td>
                                {/* <td className="py-2 px-4"><p className="py-1 px-2 text-[10px] bg-green-600 text-white text-center uppercase w-fit mx-auto rounded-sm">Approved</p></td> */}
                                <td className="py-2 px-4">2023-10-0{index + 1}</td>
                                <td className="py-2 px-4"> Edit</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <button className="px-5 py-3 bg-(--primary-color) text-white fixed bottom-25 right-20 rounded-md shadow-lg cursor-pointer flex gap-3 items-center justify-center text-sm"><FontAwesomeIcon icon={"fa-solid fa-plus"} /> Add Agent</button>
            </div>
            <PaginationSection
                pageCount={Math.ceil(data.length / itemsPerPage)}
                onPageChange={handlePageChange}
                forcePage={currentPage}
            />
        </PageWrapper>
    )
}

export default AdminAgents;