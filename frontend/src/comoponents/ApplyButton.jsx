import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useNavigation } from "../contexts/NavigationContext";

const ApplyButton = () => {
    const { navigate } = useNavigation();
    return (
        <div className="fixed bottom-10 right-10 z-50 group">
            {/* Pulse ring */}
            <div className="absolute inset-0 animate-ping group-hover:[animation:none] rounded-full bg-(--primary-color) opacity-50 w-full h-full" style={{animationDuration: "1s"}}></div>
            {/* <div className="absolute inset-0 animate-ping rounded-full bg-(--primary-color) opacity-50 w-full h-full" style={{animationDuration: "1.5s"}}></div> */}
            {/* Button */}
            <button className="relative bg-(--primary-color) h-12 min-w-[3rem] flex items-center justify-center px-5 text-white text-sm md:text-base rounded-full shadow-md cursor-pointer hover:opacity-90 duration-200 overflow-hidden group" onClick={() => navigate("/apply")}>
                <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:mr-2 transition-all duration-500 whitespace-nowrap">
                Apply Now
                </span>
                <FontAwesomeIcon icon="fa-solid fa-graduation-cap" size="lg" />
            </button>
        </div>
    );
};

export default ApplyButton;
