import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import PageWrapper from "../../comoponents/PageWrapper"
import SummaryCards from "../../comoponents/common/SummaryCards";
import LineGraph from "../../comoponents/common/LineGraph";
import BarGraph from "../../comoponents/common/BarGraph";

const AdminDashboard = () => {
    const summaryData = [
        {
            icon: "fa-solid fa-file-lines",
            count: 2000,
            label: "Total Applications"
        },
        {
            icon: "fa-solid fa-check",
            count: 300,
            label: "Applications Approved"
        },
        {
            icon: "fa-solid fa-users",
            count: 5,
            label: "Total Agents"
        },
        {
            icon: "fa-solid fa-graduation-cap",
            count: 12,
            label: "Total Colleges"
        }
    ]

    const lineGraphData = [
        { name: 'Jan', applicationsReceived: 30, applicationsApproved: 20 },
        { name: 'Feb', applicationsReceived: 45, applicationsApproved: 30 },
        { name: 'Mar', applicationsReceived: 20, applicationsApproved: 20 },
        { name: 'Apr', applicationsReceived: 100, applicationsApproved: 50 },
        { name: 'May', applicationsReceived: null, applicationsApproved: null },
        { name: 'Jun', applicationsReceived: null, applicationsApproved: null },
        { name: 'Jul', applicationsReceived: null, applicationsApproved: null },
        { name: 'Aug', applicationsReceived: null, applicationsApproved: null },
        { name: 'Sep', applicationsReceived: null, applicationsApproved: null },
        { name: 'Oct', applicationsReceived: null, applicationsApproved: null },
        { name: 'Nov', applicationsReceived: null, applicationsApproved: null },
        { name: 'Dec', applicationsReceived: null, applicationsApproved: null },
    ];

    const barGraphData = [
        { name: 'Mon', applications: 2 },
        { name: 'Tue', applications: 5 },
        { name: 'Wed', applications: 1 },
        { name: 'Thu', applications: 10 },
        { name: 'Fri', applications: 2 },
        { name: 'Sat', applications: 6 },
        { name: 'Sun', applications: 3 }
    ];

    return (
        <PageWrapper className="w-full">
            <div>
                <div className="flex w-full gap-6">
                    {summaryData.map((item, index) => (
                        <SummaryCards key={index} data={item} />
                    ))}
                </div>
                <div className="flex w-full gap-6 mt-5">
                    <BarGraph title={"Applications this week"} width={525} height={270} data={barGraphData} />
                    <LineGraph title={"Applications over the year"} width={600} height={270} data={lineGraphData} />
                </div>
                <div className="h-full p-5 mt-5 bg-white rounded-md shadow-sm -w-full">
                    <h2 className="text-md font-semibold mb-5 text-(--secondary-color)">Recent Applications</h2>
                    <div className="overflow-y-auto max-h-100">
                        <table className="w-full text-sm table-auto">
                            <thead className="sticky top-0 bg-white">
                                <tr className="text-xs border-b border-gray-200">
                                    <th className="px-4 py-2 text-left">APPLICATION ID</th>
                                    <th className="px-4 py-2 text-left">APPLICANT</th>
                                    <th className="px-4 py-2 text-left">COLLEGE</th>
                                    <th className="px-4 py-2 text-center">STATUS</th>
                                    <th className="px-4 py-2 text-left">DATE</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* Sample data, replace with actual data */}
                                {Array.from({ length: 10 }).map((_, index) => (
                                    <tr key={index} className="border-b border-gray-200 cursor-pointer hover:bg-(--accent-color) transition-colors duration-200">
                                        <td className="px-4 py-2">APP-{index + 1}</td>
                                        <td className="flex items-center gap-3 p-4">
                                            <img src="..\src\assets\default-applicant.jpg" width={35} height={35} className="rounded-md" />
                                            <div>
                                                <p className="text-(--secondary-color) font-semibold">Applicant {index + 1}</p>
                                                <p className="text-xs text-gray-500">applicant{index + 1}@abc.xyz</p>
                                            </div>
                                        </td>
                                        <td className="px-4 py-2">College {index + 1}</td>
                                        <td className="px-4 py-2"><p className="py-1 px-2 text-[10px] bg-green-600 text-white text-center uppercase w-fit mx-auto rounded-sm">Approved</p></td>
                                        <td className="px-4 py-2">2023-10-0{index + 1}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </PageWrapper>
    )
}

export default AdminDashboard;