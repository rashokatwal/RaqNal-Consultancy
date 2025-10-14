import { useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useNavigation } from "../../contexts/NavigationContext";
import { homeAssets } from "../../assets/assets";
import { useEffect, useState } from "react";
import { useSignout } from "../../hooks/userSignOut";

const Sidebar = () => {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const { navigate } = useNavigation();
  const { signout } = useSignout();
  const currentPath = location.pathname;
  const [isProfileDropDownOpen, setProfileIsDropdownOpen] = useState(currentPath.includes("/admin/profile"));
  const [isApplicationsDropDownOpen, setApplicationsIsDropdownOpen] = useState(currentPath.includes("/admin/application"));

  const adminNavItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: "fa-solid fa-chart-simple", subItems: null },
    { name: "Applications", path: "/admin/application", icon: "fa-solid fa-file-lines", subItems: [{name: "All", path: "/admin/applications/all", icon: "fa-solid fa-folder"}, {name: "Assigned", path: "/admin/applications/assigned", icon: "fa-solid fa-user-check"}] },
    { name: "Agents", path: "/admin/agents", icon: "fa-solid fa-user-tie", subItems: null },
  ];

  const agentNavItems = [
    { name: "Dashboard", path: "/agent/dashboard", icon: "fa-solid fa-chart-simple" },
    { name: "Applications", path: "/agent/applications", icon: "fa-solid fa-file-lines" },
    { name: "Tasks", path: "/agent/tasks", icon: "fa-solid fa-bars-progress" },
  ];

  const handleSignout = () => {
    signout();
    navigate('/login');
  }

  const isAdmin = currentPath.startsWith("/admin");
  const navItems = isAdmin ? adminNavItems : agentNavItems;

  return (
    <aside className="fixed left-0 h-full p-5 pr-2 text-center text-white min-w-fit 2xl:relative z-9 rounded-2xl">
        <div className="h-full px-3 py-10 bg-gradient-to-tr from-(--accent-color) via-white to-white rounded-lg shadow-md" >
            <div>
              <img src={homeAssets.logo} alt="Logo" className="mb-10 ml-5 rounded-lg w-30"/>
              <button className="cursor-pointer whitespace-nowrap px-5 py-3 bg-(--primary-color) m-5 mb-3 rounded-md text-sm flex items-center gap-5 border-2 hover:bg-(--accent-color) hover:text-(--secondary-color) hover:font-normal transition-all duration-250 hover:border-(--primary-color) hover:translate-y-[-2px] active:translate-y-0 group">New Application <FontAwesomeIcon icon="fa-solid fa-plus" /></button>
              <ul className="px-2 py-4 mx-5 space-y-8 text-sm font-medium text-gray-400">
                  {navItems.map((item) => (
                      <div key={item.name}>
                        <li
                          onClick={() => item.subItems ? setApplicationsIsDropdownOpen(!isApplicationsDropDownOpen) : navigate(item.path)}
                          className={`flex items-center gap-3 cursor-pointer transition-colors ${
                              currentPath.includes(item.path) ? "text-(--secondary-color) font-semibold" : "hover:text-(--primary-color) duration-200"
                          }`}
                          >
                              <span className="flex items-center justify-center w-5 h-5">
                                  <FontAwesomeIcon icon={item.icon} className="text-base" />
                              </span>
                              <span className="leading-none">{item.name}</span>
                        </li>
                        {item.subItems &&
                          <ul className={`text-left space-y-4 mx-10 ${isApplicationsDropDownOpen ? "h-14 mt-5" : "h-0"} text-gray-400 overflow-hidden duration-500`}>
                            {item.subItems.map((subItem) => (
                              <li key={subItem.name} className={`cursor-pointer ${currentPath.includes(subItem.path) ? "text-(--secondary-color) font-semibold" : "hover:text-(--primary-color) duration-200"}`} onClick={() => navigate(subItem.path)}><FontAwesomeIcon icon={subItem.icon} className="mr-4" />{subItem.name}</li>
                            ))}
                          </ul>
                        }
                      </div>
                  ))}
              </ul>
            </div>
            <h2 className="mx-5 my-4 text-xs font-extrabold text-left text-gray-500">ACCOUNT</h2>
            <div className="relative px-2 py-3 mx-5 text-sm font-medium text-left text-gray-400">
              <div className="flex items-center gap-3" onClick={() => setProfileIsDropdownOpen(!isProfileDropDownOpen)}>
                <img src="..\..\src\assets\default-applicant.jpg" width={25} height={25} className="rounded-full" /><p className={`cursor-pointer ${currentPath == "/admin/profile" ? "text-(--secondary-color) font-semibold" : "hover:text-(--primary-color) duration-200"}`}>{user.firstName + " " + user.lastName}</p><FontAwesomeIcon icon="fa-solid fa-chevron-down" className={`text-xs cursor-pointer ${isProfileDropDownOpen ? "rotate-180" : ""} duration-200`} />
              </div>
              <ul className={`space-y-4 my-6 mx-10 ${isProfileDropDownOpen ? "h-100" : "h-0"} overflow-hidden duration-500`}>
                <li className={`cursor-pointer ${currentPath == "/admin/profile" ? "text-(--secondary-color) font-semibold" : "hover:text-(--primary-color) duration-200"}`} onClick={() => navigate(isAdmin ? "/admin/profile" : "/agent/profile")}><FontAwesomeIcon icon="fa-solid fa-user" className="mr-4" />Profile</li>
                <li className="text-red-400 duration-200 cursor-pointer hover:text-red-500" onClick={() => handleSignout()}><FontAwesomeIcon icon="fa-solid fa-arrow-right-from-bracket" className="mr-4" />Logout</li>
              </ul>
            </div>
        </div>
    </aside>
  );
};


export default Sidebar;