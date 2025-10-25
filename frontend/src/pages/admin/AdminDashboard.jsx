import { useEffect, useState, useMemo } from "react";
import PageWrapper from "../../comoponents/PageWrapper";
import SummaryCards from "../../comoponents/common/SummaryCards";
import LineGraph from "../../comoponents/common/LineGraph";
import BarGraph from "../../comoponents/common/BarGraph";
import authRequestHandler from "../../helpers/authRequestHandler";
import BASE_URL from "../../utils/config";
import { useNavigation } from "../../contexts/NavigationContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const AdminDashboard = () => {
  const [applications, setApplications] = useState([]);
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const { navigate } = useNavigation();

  // State for responsive graph dimensions
  const [graphDimensions, setGraphDimensions] = useState({
    width: 600,
    barWidth: 525
  });

  // Update graph dimensions on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        // Mobile
        setGraphDimensions({ width: 350, barWidth: 350 });
      } else if (window.innerWidth < 1024) {
        // Tablet
        setGraphDimensions({ width: 450, barWidth: 450 });
      } else {
        // Desktop
        setGraphDimensions({ width: 600, barWidth: 525 });
      }
    };

    // Set initial dimensions
    handleResize();

    // Add event listener
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Memoized utility functions
  const getWeekNumber = useMemo(() => (date) => {
    const firstJan = new Date(date.getFullYear(), 0, 1);
    const pastDays = (date - firstJan) / 86400000;
    return Math.ceil((pastDays + firstJan.getDay() + 1) / 7);
  }, []);

  // Memoized data calculations
  const summaryData = useMemo(() => {
    const approvedCount = applications.filter(app => app.status === "Approved").length;
    return [
      { icon: "fa-solid fa-file-lines", count: applications.length, label: "Total Applications" },
      { icon: "fa-solid fa-check", count: approvedCount, label: "Applications Approved" },
      { icon: "fa-solid fa-users", count: agents.length, label: "Total Agents" },
      { icon: "fa-solid fa-graduation-cap", count: 12, label: "Total Colleges" },
    ];
  }, [applications, agents]);

  const lineGraphData = useMemo(() => {
    const now = new Date();
    const currentYear = now.getFullYear();
    
    const appsThisYear = applications.filter(app => 
      new Date(app.createdAt).getFullYear() === currentYear
    );

    const monthly = {};
    appsThisYear.forEach(app => {
      const month = new Date(app.createdAt).toLocaleString("default", { month: "short" });
      monthly[month] = (monthly[month] || 0) + 1;
    });

    const currentMonthIndex = new Date().getMonth();
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return months.map((m, index) => ({
        name: m,
        applicationsReceived: index > currentMonthIndex ? null : (monthly[m] || 0)
    }));
  }, [applications]);

  const barGraphData = useMemo(() => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentWeek = getWeekNumber(now);

    const appsThisWeek = applications.filter(app => {
      const appDate = new Date(app.createdAt);
      return (
        appDate.getFullYear() === currentYear &&
        getWeekNumber(appDate) === currentWeek
      );
    });

    const weekdays = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
    const weekly = {};
    appsThisWeek.forEach(app => {
      const day = weekdays[new Date(app.createdAt).getDay()];
      weekly[day] = (weekly[day] || 0) + 1;
    });

    return weekdays.map(d => ({ name: d, applications: weekly[d] || 0 }));
  }, [applications, getWeekNumber]);

  // Recent applications (first 10 for better performance)
  const recentApplications = useMemo(() => 
    applications.slice(0, 10), [applications]
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Fetch data in parallel for better performance
        const [appRes, agentRes] = await Promise.all([
          authRequestHandler.get("/applications/all?page=1&limit=0"),
          authRequestHandler.get("/agents?page=1&limit=0")
        ]);

        setApplications(appRes.data.applications || []);
        setAgents(agentRes.data.agents || []);

      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "approved": return "bg-[#53AC57]";
      case "pending": return "bg-[#57606E]";
      default: return "bg-red-400";
    }
  };

  return (
    <PageWrapper className="w-full">
      <div>
        {/* Summary Cards - Responsive grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
          {summaryData.map((item, index) => (
            <SummaryCards key={index} data={item} />
          ))}
        </div>

        {/* Graphs - Responsive layout */}
        <div className="flex flex-col gap-5 mt-5 lg:flex-row">
          <div className="flex justify-center lg:flex-1">
            <BarGraph 
              title="Applications this week" 
              width={graphDimensions.barWidth} 
              height={270} 
              data={barGraphData} 
            />
          </div>
          <div className="flex justify-center lg:flex-1">
            <LineGraph 
              title="Applications over the year" 
              width={graphDimensions.width} 
              height={270} 
              data={lineGraphData} 
            />
          </div>
        </div>

        {/* Recent Applications Table */}
        <div className="w-full h-full p-4 mt-5 bg-white rounded-md shadow-sm sm:p-5">
          <h2 className="mb-4 text-md font-semibold text-(--secondary-color) sm:mb-5">Recent Applications</h2>
          <div className="overflow-x-auto">
            <div className="min-w-full overflow-y-auto max-h-80 sm:max-h-100">
              <table className="w-full text-sm table-auto">
                <thead className="sticky top-0 bg-white">
                  <tr className="text-xs border-b border-gray-200">
                    <th className="px-3 py-2 text-left sm:px-4">APPLICATION ID</th>
                    <th className="px-3 py-2 text-left sm:px-4">APPLICANT</th>
                    <th className="px-3 py-2 text-left sm:px-4">COUNTRY</th>
                    <th className="px-3 py-2 text-center sm:px-4">STATUS</th>
                    <th className="px-3 py-2 text-left sm:px-4">DATE</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-gray-500">
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-4 h-4 border-2 border-(--primary-color) rounded-full border-t-transparent animate-spin"></div>
                          Loading applications...
                        </div>
                      </td>
                    </tr>
                  ) : recentApplications.length === 0 ? (
                    <tr>
                        <td colSpan="6" className="px-4 py-8 text-center">
                            <FontAwesomeIcon icon="fa-regular fa-folder-open" className="mb-3 text-3xl text-gray-400" />
                            <p className="mb-1 text-gray-500">No applications found</p>
                            <p className="text-sm text-gray-400">
                                No applications have been submitted yet.
                            </p>
                        </td>
                    </tr>
                  ) : (
                    recentApplications.map((app) => (
                      <tr
                        key={app._id}
                        className="border-b border-gray-200 cursor-pointer hover:bg-(--accent-color) transition-colors duration-200"
                        onClick={() => navigate(`/admin/application/${app._id}`)}
                      >
                        <td className="px-3 py-2 sm:px-4">
                          <code className="text-xs text-gray-500 truncate max-w-[80px] sm:max-w-none block">
                            {app._id.substring(0, 8)}...
                          </code>
                        </td>
                        <td className="px-3 py-2 sm:px-4">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <img
                              src={app.files?.passportPhoto ? `${BASE_URL}${app.files.passportPhoto}` : "../src/assets/default-applicant.jpg"}
                              width={35}
                              height={35}
                              className="flex-shrink-0 rounded-md"
                              alt="Applicant"
                              onError={(e) => {
                                e.target.src = "../src/assets/default-applicant.jpg";
                              }}
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-(--secondary-color) font-semibold truncate text-sm">
                                {app.fullName}
                              </p>
                              <p className="text-xs text-gray-500 truncate">
                                {app.email}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-2 sm:px-4">
                          <span className="text-sm text-gray-700 truncate block max-w-[80px] sm:max-w-none">
                            {app.preferredCountry}
                          </span>
                        </td>
                        <td className="px-3 py-2 sm:px-4">
                          <div className="flex justify-center">
                            <span className={`py-1 px-2 text-[10px] text-white text-center uppercase rounded-sm ${getStatusColor(app.status)}`}>
                              {app.status}
                            </span>
                          </div>
                        </td>
                        <td className="px-3 py-2 sm:px-4">
                          <span className="text-sm text-gray-600 whitespace-nowrap">
                            {new Date(app.createdAt).toLocaleDateString()}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default AdminDashboard;