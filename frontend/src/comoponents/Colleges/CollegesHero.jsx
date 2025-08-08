import { useState } from "react";
import { useAnimation } from "../../contexts/AnimationContext";
import { collegeDetails } from "../Home/collegeDetails";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBuildingColumns, faChevronDown, faLocation, faLocationDot } from "@fortawesome/free-solid-svg-icons";

const CollegesHero = ({search}) => {
    const { Animated } = useAnimation();
    const [ collegeName, setCollegeName ] = useState("");
    const [ collegeLocation, setCollegeLocation ] = useState("");

    const locations =[...new Set(collegeDetails.map(college => college.location))]

    return (
        <div className="w-full h-[70vh] min-h-fit">
            <div className="absolute h-[80vh] inset-0 bg-[url('../src/assets/Colleges/colleges_hero_1.jpeg')] bg-cover bg-center opacity-50"></div>
            <div className="z-10 flex flex-col items-center justify-start w-full">
                <div className="relative md:max-w-6xl sm:w-full text-center px-[20px] mt-20">
                    <div className="mx-auto md:max-w-2xl">
                        <Animated type="slide-from-bottom" className="text-[1.8em]/10 md:text-[3em]/16 font-bold text-center text-(--secondary-color)">
                            Colleges
                        </Animated>
                        <Animated type="slide-from-bottom" delay={0.4} className="text-[1.3em]/10 md:text-[2em] font-medium text-(--secondary-color) my-3">
                            Find the Right College for Your Future
                        </Animated>
                        <Animated type="slide-from-bottom" delay={0.6} className="text-[0.9em] md:text-[1.1em]">Discover top colleges and universities that match your passion and ambition. Take the next step towards building your dream career abroad.</Animated>
                    </div>
                    <Animated type="slide-from-bottom" delay={0.8} className="gap-2 md:flex">
                        <div className="bg-white outline-none relative gap-5 shadow-md border-1 border-[#9c9c9c3c] rounded-md px-7 py-4 w-full mt-10">
                            <FontAwesomeIcon icon={faBuildingColumns} className="absolute opacity-60 top-1/3 text-(--secondary-color)" />
                            <input
                                type="text"
                                placeholder="Search College"
                                onChange={(e) => setCollegeName(e.target.value)}
                                className="h-full w-full outline-none text-[0.9em] md:text-[1.1em] text-[#555] ml-10"
                            />
                        </div>

                        <div className="bg-white outline-none relative shadow-md border-1 border-[#9c9c9c3c] rounded-md px-7 py-4 w-full mt-2 md:mt-10 text-[#555]">
                            <FontAwesomeIcon icon={faLocationDot} className="absolute opacity-60 top-1/3 text-(--secondary-color)" />
                            <select
                                className="h-full w-full outline-none text-[0.9em] md:text-[1.1em] text-[#555] ml-10 appearance-none cursor-pointer"
                                defaultValue=""
                                onChange={(e) => setCollegeLocation(e.target.value)}
                            >
                                <option value="" disabled>Select Location</option>
                                {locations.map((location, index) => (
                                    <option key={index} value={location} >{location}</option>
                                ))}
                            </select>
                            <FontAwesomeIcon icon={faChevronDown} className="absolute opacity-60 top-1/3 right-8 text-(--secondary-color)" />
                        </div>

                        <button className="w-full md:w-fit mt-2 md:mt-10 bg-[var(--primary-color)] text-white text-[0.9em] md:text-[1.1em] px-12 py-4 rounded-lg shadow-md hover:bg-[var(--secondary-color)] cursor-pointer duration-200" onClick={() => search(collegeName, collegeLocation)}>
                            Search
                        </button>
                    </Animated>
                </div>
            </div>
        </div>
    )
}

export default CollegesHero;