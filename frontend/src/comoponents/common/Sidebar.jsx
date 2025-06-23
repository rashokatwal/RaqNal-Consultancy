import { useNavigation } from "../../contexts/NavigationContext";

// import { useNavigate } from "react-router-dom";

const Sidebar = () => {
    const { navigate } = useNavigation();
    return (
        // <div>
            <div className="w-1/4 h-screen bg-gray-800 text-white p-5 ">
                <h2 className="text-xl font-bold mb-4">Raqnal</h2>
                <ul className="space-y-2">
                    <li className="hover:bg-gray-700 p-2 rounded cursor-pointer" onClick={() => navigate("/admin/dashboard")}>Dashboard</li>
                    <li className="hover:bg-gray-700 p-2 rounded cursor-pointer" onClick={() => navigate("/admin/applications")}>Applicaitons</li>
                    <li className="hover:bg-gray-700 p-2 rounded cursor-pointer" onClick={() => navigate("/admin/agents")}>Agents</li>
                    <li className="hover:bg-gray-700 p-2 rounded cursor-pointer" onClick={() => navigate("/admin/contact")}>Contact</li>
                </ul>
            </div>
        // </div>
    )
}

export default Sidebar;