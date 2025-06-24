import { useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useNavigation } from "../../contexts/NavigationContext";

const Sidebar = () => {
  const location = useLocation();
  const { navigate } = useNavigation();
  const currentPath = location.pathname;

  const navItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: "fa-solid fa-chart-simple" },
    { name: "Applications", path: "/admin/applications", icon: "fa-solid fa-file-lines" },
    { name: "Agents", path: "/admin/agents", icon: "fa-solid fa-user-group" },
  ];

  return (
    <div className="h-screen min-w-50 bg-gray-800 text-white shadow-lg">
        
        <ul className="space-y-6 text-sm font-medium text-gray-400 p-4 mx-5">
            {navItems.map((item) => (
                <li
                key={item.name}
                onClick={() => navigate(item.path)}
                className={`flex items-center gap-3 cursor-pointer transition-colors ${
                    currentPath === item.path ? "text-white font-semibold" : "hover:text-white"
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
  );
};


export default Sidebar;