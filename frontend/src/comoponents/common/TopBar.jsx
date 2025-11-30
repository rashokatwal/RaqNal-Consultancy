import { faBars } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useLocation } from "react-router-dom";

const TopBar = ({isSidebarOpen, setIsSidebarOpen}) => {
    const { pathname } = useLocation();
    const toWordFormat = word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    const pathParts = pathname.split('/').filter(part => part);
    const formattedParts = pathParts.map(part => toWordFormat(part.replace(/-/g, ' ')));

    return (
        <div className="flex items-center justify-between mb-5">
            <div className="flex items-center justify-center gap-10 mb-5">
                <div className="block 2xl:hidden" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
                    <FontAwesomeIcon icon={faBars} className="text-2xl cursor-pointer text-(--secondary-color) hover:text-(--primary-color) duration-200" />
                </div>
                <div>
                    <p className="mb-2 text-sm font-medium">{formattedParts[0]} / <span className="text-(--secondary-color)">{formattedParts[1]}</span> {formattedParts[2] &&  <span className="text-(--secondary-color)"> / {formattedParts[2]}</span>}</p>
                    <h1 className="text-xl font-bold text-(--secondary-color)">{formattedParts[1]}</h1>
                </div>
            </div>
            <div>
                <input type="text" placeholder="Search Applicant" className="py-2 px-5 bg-white border-1 w-60 border-gray-300 rounded-md mr-3 text-sm focus:outline-(--primary-color)" />
                <button className="text-sm cursor-pointer hover:text-(--primary-color) duration-200"><FontAwesomeIcon icon="fa-solid fa-magnifying-glass" /></button>
            </div>
        </div>
    )
}

export default TopBar;