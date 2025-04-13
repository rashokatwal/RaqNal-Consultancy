import { useAnimation } from "../../contexts/AnimationContext";

const CollegeDetailBody = ({name}) => {
    const { Animated } = useAnimation();
    const facilities = [
        "50+ Acres Campus",
        "8 Technologically Advanced Multi-storey Buildings",
        "24/7 WI-FI enabled Cloud Campus",
        "Guinness Record Holder Library with Digital Resources",
        "Audio-Visually Equipped Classrooms",
        "Auditorium with 1000+ Seating Capacity",
        "Music and Dance Academy",
        "4 Acres Sports Ground + Indoor Sports Facilities",
        "Hygienic Cafeterias",
        "70+ Buses for Transportation",
        "Ramp Access for Differently Abled",
        "In-house Medical Facility",
      ];
    return (
        <div>
            <Animated type="slide-from-left" className="relative md:max-w-7xl sm:w-full text-center px-[20px] m-auto mt-10">
                <div className="mb-15">
                    <h1 className="text-[1.2em] md:text-[1.5em] font-medium text-(--secondary-color) my-2">DISCOVER</h1>
                    <p className="tracking-wide">
                        India's higher education system is the 3rd largest in the world, next to the USA and China. We, at Marwadi University, strive to set benchmarks with this global vision. Marwadi Education Foundation is the only NAAC A+ accredited institution in Gujarat and among the only 4% across India. Marwadi University is recognised by Universities Grants Commission (UGC - Govt. of India) and offers internationally recognised degrees. 9000 students from 39 countries are enrolled in 32 courses. Tie-ups with 25 institutes and universities across the globe for exchange programmes providing global exposure and limitless opportunities to MU students.
                    </p>
                </div>
                <div>
                    <h1 className="text-[1.2em] md:text-[1.5em] font-medium text-(--secondary-color) my-2">CAMPUS INFRASTRUCTURE</h1>
                    <div className="bg-[#E9F4FB] rounded-2xl p-6">
                        {/* <h2 className="text-2xl font-bold text-[#3598DB] mb-4">Campus Infrastructure & Facilities</h2> */}
                        <ul className="space-y-3 list-inside text-(--text-color)">
                        {facilities.map((item, index) => (
                            <li key={index} className="leading-relaxed font-medium">{item}</li>
                        ))}
                        </ul>
                    </div>
                </div>
            </Animated>
        </div>
    )
}

export default CollegeDetailBody;