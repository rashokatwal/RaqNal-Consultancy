import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import CountUp from 'react-countup';

const SummaryCards = ({ data }) => {
    return (
        <div className="w-full flex items-center gap-5 px-5 py-5 rounded-lg shadow-sm bg-white">
            <div>
                <FontAwesomeIcon icon={data.icon} size="lg" className="p-5 bg-(--accent-color) w-5 h-5 rounded-full text-(--primary-color)" />
            </div>
            <div>
                <h4 className="text-lg font-bold text-(--secondary-color)"><CountUp start={0} end={data.count} duration={3} separator="," /></h4>
                <p className="text-gray-500 text-sm whitespace-nowrap">{data.label}</p>
            </div>
        </div>
    )
}

export default SummaryCards;