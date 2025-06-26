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
            <div className="min-w-100 h-screen px-10 py-5">
                {/* <h1 className="text-2xl font-bold mb-4">Dashboard</h1> */}
                <div className="flex w-full gap-6">
                    {summaryData.map((item, index) => (
                        <SummaryCards key={index} data={item} />
                    ))}
                </div>
                <div className="flex mt-5 gap-6">
                    <div className="w-full shadow-sm p-5 pl-0">
                        <h2 className="text-md font-semibold mb-5 ml-5 text-(--secondary-color)">Agents</h2>
                    </div>
                    <LineGraph title={"Applications"}/>
                </div>
            </div>
        </PageWrapper>
    )
}

export default AdminDashboard;