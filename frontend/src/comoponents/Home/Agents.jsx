import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { homeAssets } from "../../assets/assets";
import { useAnimation } from "../../contexts/AnimationContext";

const Agents = () => {
    const { Animated } = useAnimation();
    return(
        <div className="text-center my-25">
            <Animated type="slide-from-bottom" className="relative md:max-w-2xl sm:w-full text-center px-[20px] m-auto mt-20 lg:mt-40">
                <h1 className="text-[1em] md:text-[1.2em] font-medium text-(--secondary-color)">AGENTS</h1>
                <h2 className="text-[1.5em]/10 md:text-[2em] font-medium text-(--secondary-color) my-3">
                    Expert Guidance from Our Skilled Agents
                </h2>
                <p>Our experienced agents are here to provide expert advice and tailored solutions, ensuring you find the perfect educational and career opportunities. Trust their knowledge and dedication to guide you every step of the way.</p>
            </Animated>
            <div className="flex flex-col md:flex-row items-center justify-center gap-10 mt-15">
                <Animated type="slide-from-bottom" className="shadow-sm border-1 border-[#9c9c9c3c] rounded-md overflow-hidden duration-200 cursor-pointer mx-[50px] sm:mx-0">
                    <div className="sm:h-[500px] md:h-[330px]">
                        <img src={homeAssets.agent_1} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex items-center justify-start gap-5 px-6 py-5">
                        <div className="w-full text-center">
                            <h3 className="text-(--secondary-color) font-bold mb-1">
                                Nathanael F. Molubah
                            </h3>
                            <p className="text-[0.9em]">
                                Agent
                            </p>
                        </div>
                    </div>
                </Animated>
                <Animated type="slide-from-bottom" delay={0.4} className="shadow-sm border-1 border-[#9c9c9c3c] rounded-md overflow-hidden duration-200 cursor-pointer mx-[50px] sm:mx-0">
                    <div className="sm:h-[500px] md:h-[330px]">
                        <img src={homeAssets.agent_2} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex items-center justify-start gap-5 px-6 py-5">
                        <div className="w-full text-center">
                            <h3 className="text-(--secondary-color) font-bold mb-1">
                                James Butler
                            </h3>
                            <p className="text-[0.9em]">
                                Agents Coordinator
                            </p>
                        </div>
                    </div>
                </Animated>
                <Animated type="slide-from-bottom" delay={0.6} className="shadow-sm border-1 border-[#9c9c9c3c] rounded-md overflow-hidden duration-200 cursor-pointer mx-[50px] sm:mx-0">
                    <div className="sm:h-[500px] md:h-[330px]">
                        <img src={homeAssets.agent_3} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex items-center justify-start gap-5 px-6 py-5">
                        <div className="w-full text-center">
                            <h3 className="text-(--secondary-color) font-bold mb-1">
                                James Butler
                            </h3>
                            <p className="text-[0.9em]">
                                Agents Coordinator
                            </p>
                        </div>
                    </div>
                </Animated>
            </div>
        </div>
    )
}

export default Agents;