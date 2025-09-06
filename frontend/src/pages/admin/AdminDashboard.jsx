import { useEffect, useState } from "react";
import PageWrapper from "../../comoponents/PageWrapper";
import SummaryCards from "../../comoponents/common/SummaryCards";
import LineGraph from "../../comoponents/common/LineGraph";
import BarGraph from "../../comoponents/common/BarGraph";
// import guestRequestHandler from "../../utils/guestRequestHandler"; // axios instance
import authRequestHandler from "../../helpers/authRequestHandler";
import BASE_URL from "../../utils/config";
import { useNavigation } from "../../contexts/NavigationContext";

const AdminDashboard = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [summaryData, setSummaryData] = useState([
    { icon: "fa-solid fa-file-lines", count: 0, label: "Total Applications" },
    { icon: "fa-solid fa-check", count: 0, label: "Applications Approved" },
    { icon: "fa-solid fa-users", count: 0, label: "Total Agents" },
    { icon: "fa-solid fa-graduation-cap", count: 0, label: "Total Colleges" },
  ]);

  const [lineGraphData, setLineGraphData] = useState([]);
  const [barGraphData, setBarGraphData] = useState([]);
  const { navigate } = useNavigation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const appRes = await authRequestHandler.get("/applications/all?page=1&limit=0");

        const { applications, total } = appRes.data;
        setApplications(applications);
        console.log("Fetched applications:", applications);

        const agentRes = await authRequestHandler.get("/agents?page=1&limit=0");
        const totalAgents = agentRes.data.total;

        // summary
        const approvedCount = applications.filter(app => app.status === "Approved").length;
        setSummaryData([
          { icon: "fa-solid fa-file-lines", count: total, label: "Total Applications" },
          { icon: "fa-solid fa-check", count: approvedCount, label: "Applications Approved" },
          { icon: "fa-solid fa-users", count: totalAgents, label: "Total Agents" },
          { icon: "fa-solid fa-graduation-cap", count: 12, label: "Total Colleges" },
        ]);

        // Get current year + week info
        const now = new Date();
        const currentYear = now.getFullYear();

        const getWeekNumber = (date) => {
          const firstJan = new Date(date.getFullYear(), 0, 1);
          const pastDays = (date - firstJan) / 86400000;
          return Math.ceil((pastDays + firstJan.getDay() + 1) / 7);
        };
        const currentWeek = getWeekNumber(now);

        // filter for this year
        const appsThisYear = applications.filter(app => {
          return new Date(app.createdAt).getFullYear() === currentYear;
        });

        // filter for this week only
        const appsThisWeek = applications.filter(app => {
          const appDate = new Date(app.createdAt);
          return (
            appDate.getFullYear() === currentYear &&
            getWeekNumber(appDate) === currentWeek
          );
        });

        // line graph (monthly, this year only)
        const monthly = {};
        appsThisYear.forEach(app => {
          const month = new Date(app.createdAt).toLocaleString("default", { month: "short" });
          monthly[month] = (monthly[month] || 0) + 1;
        });
        const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
        setLineGraphData(months.map(m => ({ name: m, applicationsReceived: monthly[m] || 0 })));

        // bar graph (weekly, this week only)
        const weekdays = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
        const weekly = {};
        appsThisWeek.forEach(app => {
          const day = weekdays[new Date(app.createdAt).getDay()];
          weekly[day] = (weekly[day] || 0) + 1;
        });
        setBarGraphData(weekdays.map(d => ({ name: d, applications: weekly[d] || 0 })));

      } catch (err) {
        console.error("Error fetching applications:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);


  return (
    <PageWrapper className="w-full">
      <div>
        {/* Summary Cards */}
        <div className="flex w-full gap-6">
          {summaryData.map((item, index) => (
            <SummaryCards key={index} data={item} />
          ))}
        </div>

        {/* Graphs */}
        <div className="flex w-full gap-6 mt-5">
          <BarGraph title="Applications this week" width={525} height={270} data={barGraphData} />
          <LineGraph title="Applications over the year" width={600} height={270} data={lineGraphData} />
        </div>

        {/* Recent Applications Table */}
        <div className="w-full h-full p-5 mt-5 bg-white rounded-md shadow-sm">
          <h2 className="text-md font-semibold mb-5 text-(--secondary-color)">Recent Applications</h2>
          <div className="overflow-y-auto max-h-100">
            <table className="w-full text-sm table-auto">
              <thead className="sticky top-0 bg-white">
                <tr className="text-xs border-b border-gray-200">
                  <th className="px-4 py-2 text-left">APPLICATION ID</th>
                  <th className="px-4 py-2 text-left">APPLICANT</th>
                  <th className="px-4 py-2 text-left">PREFERRED COUNTRY</th>
                  <th className="px-4 py-2 text-center">STATUS</th>
                  <th className="px-4 py-2 text-left">DATE</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={5} className="py-4 text-center">Loading...</td>
                  </tr>
                ) : (
                  applications.map((app, index) => (
                    <tr
                      key={index}
                      className="border-b border-gray-200 cursor-pointer hover:bg-(--accent-color) transition-colors duration-200"
                      onClick={() => navigate(`/admin/application/${app._id}`)}
                    >
                      <td className="px-4 py-2">{app._id}</td>
                      <td className="flex items-center gap-3 p-4">
                        <img
                          src={app.files.passportPhoto ? `${BASE_URL + app.files.passportPhoto}` : "../src/assets/default-applicant.jpg"}
                          width={35}
                          height={35}
                          className="rounded-md"
                          alt="Applicant"
                        />
                        <div>
                          <p className="text-(--secondary-color) font-semibold">{app.fullName}</p>
                          <p className="text-xs text-gray-500">{app.email}</p>
                        </div>
                      </td>
                      <td className="px-4 py-2">{app.preferredCountry}</td>
                      <td className="px-4 py-2">
                        <p className={`py-1 px-2 text-[10px] text-white text-center uppercase w-fit mx-auto rounded-sm
                          ${app.status === "approved" ? "bg-[#53AC57]" : app.status === "pending" ? "bg-[#57606E]" : "bg-red-400"}`}>
                          {app.status}
                        </p>
                      </td>
                      <td className="px-4 py-2">
                        {new Date(app.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default AdminDashboard;
