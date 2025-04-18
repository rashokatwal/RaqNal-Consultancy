import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useAnimation } from "../../contexts/AnimationContext";
import { collegeAssets } from "../../assets/assets";
import { collegeContents } from "./collegeContents";

const CollegeDetailsHero = ({name}) => {
    const { Animated } = useAnimation();
    const college = collegeContents[name];
    
    return (
        <div className="w-full h-[40vh] min-h-fit">
            <div className="absolute h-[50vh] inset-0 bg-[url('../src/assets/Colleges/marwadi_cover.jpg')] bg-cover bg-center before:content-[''] before:h-full before:w-full before:absolute before:bg-black before:opacity-40"></div>
            <div className="flex flex-col items-center justify-start w-full z-10">
                <div className="relative md:max-w-6xl sm:w-full text-center px-[20px] mt-20">
                    <div className="md:max-w-2xl mx-auto">
                        <Animated type="slide-from-bottom" className="text-[1.8em]/10 md:text-[3em]/16 font-bold text-center text-white flex items-center justify-center gap-5"> 
                            <img src={collegeAssets.marwadi_logo} className="h-20 rounded-full border-5 border-(--primary-color)" />{college.name}
                        </Animated>
                        <Animated type="slide-from-bottom" delay={0.4} className="text-[0.9em] text-white md:text-[1.1em] font-normal tracking-wide"><FontAwesomeIcon icon="fa-solid fa-location-dot" className="text-(--primary-color) mr-1"/> {college.location}</Animated>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CollegeDetailsHero;