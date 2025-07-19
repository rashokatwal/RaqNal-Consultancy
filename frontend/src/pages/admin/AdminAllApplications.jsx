import { useState } from "react";
// import PaginatedItems from "../../comoponents/common/PaginationSection";
import PageWrapper from "../../comoponents/PageWrapper";
import PaginationSection from "../../comoponents/common/PaginationSection";

const AdminAllApplications = () => {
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
                            <th className="text-left py-5 px-4">APPLICATION ID</th>
                            <th className="text-left py-5 px-4">APPLICANT</th>
                            <th className="text-left py-5 px-4">COLLEGE</th>
                            <th className="text-center py-5 px-4">STATUS</th>
                            <th className="text-left py-5 px-4">DATE</th>
                            <th className="text-left py-5 px-4"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {Array.from({ length: 15 }).map((_, index) => (
                            <tr key={index} className="border-b border-gray-200 cursor-pointer hover:bg-(--accent-color) transition-colors duration-200">
                                <td className="py-2 px-4">APP-{index + 1}</td>
                                <td className="p-4 flex items-center gap-3">
                                    <img src="..\..\src\assets\default-applicant.jpg" width={35} height={35} className="rounded-md" />
                                    <div>
                                        <p className="text-(--secondary-color) font-semibold">Applicant {index + 1}</p>
                                        <p className="text-gray-500 text-xs">applicant{index + 1}@abc.xyz</p>
                                    </div>
                                </td>
                                <td className="py-2 px-4">College {index + 1}</td>
                                <td className="py-2 px-4"><p className="py-1 px-2 text-[10px] bg-green-600 text-white text-center uppercase w-fit mx-auto rounded-sm">Approved</p></td>
                                <td className="py-2 px-4">2023-10-0{index + 1}</td>
                                <td className="py-2 px-4 hover:text-(--primary-color) hover:underline"> Assign</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <PaginationSection
                pageCount={Math.ceil(data.length / itemsPerPage)}
                onPageChange={handlePageChange}
                forcePage={currentPage}
            />
        </PageWrapper>
    )
}

export default AdminAllApplications;