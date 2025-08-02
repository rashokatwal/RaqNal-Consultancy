import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import PageWrapper from "../../comoponents/PageWrapper"
import SummaryCards from "../../comoponents/common/SummaryCards";
import LineGraph from "../../comoponents/common/LineGraph";
import BarGraph from "../../comoponents/common/BarGraph";

const AgentDashboard = () => {
    const summaryData = [
        {
            icon: "fa-solid fa-check",
            count: 2000,
            label: "Total Applications Submitted"
        },
        {
            icon: "fa-solid fa-check",
            count: 300,
            label: "Tasks Assigned"
        },
        {
            icon: "fa-solid fa-hourglass-half",
            count: 5,
            label: "Pending Applications"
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
                <div className="flex mt-5 gap-6 w-full">
                    <BarGraph title={"Applications this week"} width={525} height={270} data={barGraphData} />
                    <LineGraph title={"Applications over the year"} width={600} height={270} data={lineGraphData} />
                </div>
                <div className="-w-full shadow-sm p-5 mt-5 h-full rounded-md bg-white">
                    <h2 className="text-md font-semibold mb-5 text-(--secondary-color)">Assigned Applications</h2>
                    <div className="overflow-y-auto max-h-100">
                        <table className="w-full table-auto text-sm">
                            <thead className="sticky top-0 bg-white">
                                <tr className="border-b border-gray-200 text-xs">
                                    <th className="text-left py-2 px-4">APPLICATION ID</th>
                                    <th className="text-left py-2 px-4">APPLICANT</th>
                                    <th className="text-left py-2 px-4">COLLEGE</th>
                                    <th className="text-center py-2 px-4">STATUS</th>
                                    <th className="text-left py-2 px-4">DATE</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* Sample data, replace with actual data */}
                                {Array.from({ length: 10 }).map((_, index) => (
                                    <tr key={index} className="border-b border-gray-200 cursor-pointer hover:bg-(--accent-color) transition-colors duration-200">
                                        <td className="py-2 px-4">APP-{index + 1}</td>
                                        <td className="p-4 flex items-center gap-3">
                                            <img src="..\src\assets\default-applicant.jpg" width={35} height={35} className="rounded-md" />
                                            <div>
                                                <p className="text-(--secondary-color) font-semibold">Applicant {index + 1}</p>
                                                <p className="text-gray-500 text-xs">applicant{index + 1}@abc.xyz</p>
                                            </div>
                                        </td>
                                        <td className="py-2 px-4">College {index + 1}</td>
                                        <td className="py-2 px-4"><p className="py-1 px-2 text-[10px] bg-green-600 text-white text-center uppercase w-fit mx-auto rounded-sm">Approved</p></td>
                                        <td className="py-2 px-4">2023-10-0{index + 1}</td>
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

export default AgentDashboard;