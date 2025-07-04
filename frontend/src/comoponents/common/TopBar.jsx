import { useLocation } from "react-router-dom";

const TopBar = () => {
    const { pathname } = useLocation();
    const toWordFormat = word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    const pathParts = pathname.split('/').filter(part => part);
    const formattedParts = pathParts.map(part => toWordFormat(part.replace(/-/g, ' ')));
    console.log(formattedParts);

    return (
        <div>
            <p className="text-sm font-medium mb-2">{formattedParts[0]} / <span className="text-(--secondary-color)">{formattedParts[1]}</span></p>
            <h1 className="text-xl font-bold mb-5 text-(--secondary-color)">{formattedParts[1]}</h1>
        </div>
    )
}

export default TopBar;