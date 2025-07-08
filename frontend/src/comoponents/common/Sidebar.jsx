import { useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useNavigation } from "../../contexts/NavigationContext";
import { homeAssets } from "../../assets/assets";

const Sidebar = () => {
  const location = useLocation();
  const { navigate } = useNavigation();
  const currentPath = location.pathname;

  const adminNavItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: "fa-solid fa-chart-simple" },
    { name: "Applications", path: "/admin/applications", icon: "fa-solid fa-file-lines" },
    { name: "Agents", path: "/admin/agents", icon: "fa-solid fa-user-group" },
  ];

  const agentNavItems = [
    { name: "Dashboard", path: "/agent/dashboard", icon: "fa-solid fa-chart-simple" },
    { name: "Applications", path: "/agent/applications", icon: "fa-solid fa-file-lines" },
    { name: "Tasks", path: "/agent/tasks", icon: "fa-solid fa-bars-progress" },
  ];

  return (
    <aside className="min-w-fit fixed 2xl:relative h-full left-0 text-white z-9 text-center p-5 pr-2 rounded-2xl">
        <div className="h-full py-10 px-3 rounded-lg bg-white shadow-md flex flex-col justify-between" >
            <div>
              <img src={homeAssets.logo} alt="Logo" className="w-40 mx-auto mb-10 rounded-lg"/>
              <button className="cursor-pointer whitespace-nowrap px-5 py-3 bg-(--primary-color) m-5 mb-3 rounded-md text-sm flex items-center gap-5">New Application <FontAwesomeIcon icon="fa-solid fa-plus" /></button>
              <ul className="space-y-8 text-sm font-medium text-gray-400 p-4 mx-5">
                  {adminNavItems.map((item) => (
                      <li
                      key={item.name}
                      onClick={() => navigate(item.path)}
                      className={`flex items-center gap-3 cursor-pointer transition-colors ${
                          currentPath === item.path ? "text-(--secondary-color) font-semibold" : "hover:text-(--primary-color) duration-200"
                      }`}
                      >
                          <span className="w-5 h-5 flex items-center justify-center">
                              <FontAwesomeIcon icon={item.icon} className="text-base" />
                          </span>
                          <span className="leading-none">{item.name}</span>
                      </li>
                  ))}
              </ul>
            </div>
            <div className="text-sm font-medium text-gray-400 p-4 mx-5 text-left">
              <div className="flex items-center gap-3">
                <img src="..\src\assets\default-applicant.jpg" width={25} height={25} className="rounded-full" /><p className="cursor-pointer hover:text-(--primary-color)">Varney S. Butler</p><FontAwesomeIcon icon="fa-solid fa-chevron-right" className="text-xs cursor-pointer" />
              </div>
            </div>
        </div>
    </aside>
  );
};


export default Sidebar;