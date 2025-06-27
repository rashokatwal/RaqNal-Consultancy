import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import PageWrapper from "../../comoponents/PageWrapper"
import SummaryCards from "../../comoponents/common/SummaryCards";
import LineGraph from "../../comoponents/common/LineGraph";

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

    return (
        <PageWrapper className="w-full">
            <div className="min-w-100 h-screen px-10 py-5 overflow-y-scroll">
                <p className="text-sm font-medium mb-2">Admin / <span className="text-(--secondary-color)">Dashboard</span></p>
                <h1 className="text-xl font-bold mb-5 text-(--secondary-color)">Dashboard</h1>
                <div className="flex w-full gap-6">
                    {summaryData.map((item, index) => (
                        <SummaryCards key={index} data={item} />
                    ))}
                </div>
                <div className="flex mt-5 gap-6">
                    <div className="w-full shadow-sm p-5">
                        <h2 className="text-md font-semibold mb-5 text-(--secondary-color)">Recent Applications</h2>
                        <div className="overflow-y-auto max-h-65">
                            <table className="w-full table-auto text-sm">
                                <thead className="sticky top-0 bg-white">
                                    <tr className="border-b border-gray-200">
                                        <th className="text-left py-2 px-4">Application ID</th>
                                        <th className="text-left py-2 px-4">Applicant Name</th>
                                        <th className="text-left py-2 px-4">Status</th>
                                        <th className="text-left py-2 px-4">Date</th>
                                    </tr>
                                </thead>
                                <tbody className="overflow-y-scroll h-10">
                                    {/* Sample data, replace with actual data */}
                                    {Array.from({ length: 7 }).map((_, index) => (
                                        <tr key={index} className="border-b border-gray-200">
                                            <td className="py-2 px-4">APP-{index + 1}</td>
                                            <td className="py-2 px-4">Applicant {index + 1}</td>
                                            <td className="py-2 px-4">Approved</td>
                                            <td className="py-2 px-4">2023-10-0{index + 1}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <LineGraph title={"Applications over the year"}/>
                </div>
                <div className="flex mt-5 gap-6">
                    <div className="w-full shadow-sm p-5">
                        <h2 className="text-md font-semibold mb-5 text-(--secondary-color)">Recent Applications</h2>
                        <div className="overflow-y-auto max-h-65">
                            <table className="w-full table-auto text-sm">
                                <thead className="sticky top-0 bg-white">
                                    <tr className="border-b border-gray-200">
                                        <th className="text-left py-2 px-4">Application ID</th>
                                        <th className="text-left py-2 px-4">Applicant Name</th>
                                        <th className="text-left py-2 px-4">Status</th>
                                        <th className="text-left py-2 px-4">Date</th>
                                    </tr>
                                </thead>
                                <tbody className="overflow-y-scroll h-10">
                                    {/* Sample data, replace with actual data */}
                                    {Array.from({ length: 7 }).map((_, index) => (
                                        <tr key={index} className="border-b border-gray-200">
                                            <td className="py-2 px-4">APP-{index + 1}</td>
                                            <td className="py-2 px-4">Applicant {index + 1}</td>
                                            <td className="py-2 px-4">Approved</td>
                                            <td className="py-2 px-4">2023-10-0{index + 1}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <LineGraph title={"Applications over the year"}/>
                </div>
            </div>
        </PageWrapper>
    )
}

export default AdminDashboard;