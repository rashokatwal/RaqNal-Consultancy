import { useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useNavigation } from "../../contexts/NavigationContext";
import { homeAssets } from "../../assets/assets";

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
    <div className="h-screen min-w-5 text-white relative text-center p-5">
        {/* <div className="h-full py-10 rounded-lg" > */}
            <img src={homeAssets.logo} alt="Logo" className="w-40 mx-auto mb-10"/>
            <button className="cursor-pointer px-5 py-2 bg-(--primary-color) m-5 mb-3 rounded-md text-sm flex items-center gap-5">New application <FontAwesomeIcon icon="fa-solid fa-plus" /></button>
            <ul className="space-y-8 text-sm font-medium text-gray-400 p-4 mx-5">
                {navItems.map((item) => (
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
        {/* </div> */}
    </div>
  );
};


export default Sidebar;