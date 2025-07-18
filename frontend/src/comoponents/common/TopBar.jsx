import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useLocation } from "react-router-dom";

const TopBar = () => {
    const { pathname } = useLocation();
    const toWordFormat = word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    const pathParts = pathname.split('/').filter(part => part);
    const formattedParts = pathParts.map(part => toWordFormat(part.replace(/-/g, ' ')));
    console.log(formattedParts);

    return (
        <div className="flex items-center justify-between mb-5">
            <div>
                <p className="text-sm font-medium mb-2">{formattedParts[0]} / <span className="text-(--secondary-color)">{formattedParts[1]}</span> {formattedParts[2] &&  <span className="text-(--secondary-color)"> / {formattedParts[2]}</span>}</p>
                <h1 className="text-xl font-bold mb-5 text-(--secondary-color)">{formattedParts[1]}</h1>
            </div>
            <div>
                <input type="text" placeholder="Search Applicant" className="py-2 px-5 bg-white border-1 w-60 border-gray-300 rounded-lg mr-3 text-sm focus:outline-(--primary-color)" />
                <button className="text-sm cursor-pointer hover:text-(--primary-color) duration-200"><FontAwesomeIcon icon="fa-solid fa-magnifying-glass" /></button>
            </div>
        </div>
    )
}

export default TopBar;