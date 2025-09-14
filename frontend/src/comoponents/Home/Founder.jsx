import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { homeAssets } from "../../assets/assets";
import { useAnimation } from "../../contexts/AnimationContext";

const Founder = () => {
    const { Animated } = useAnimation();
    return (
        <div className="text-center my-25">
            <Animated type="slide-from-bottom" className="relative w-full m-auto mt-20 text-center lg:mt-40">
                <h1 className="text-[1em] md:text-[1.2em] font-medium text-(--secondary-color)">FOUNDER</h1>
                <h2 className="text-[1.5em]/10 md:text-[2em] font-medium text-(--secondary-color) my-3">
                    Meet the Visionary Behind Our Success
                </h2>
            </Animated>
            <div className="lg:flex items-center w-fit m-auto mt-15 gap-x-15 px-[20px]mx-[20px] md:mx-auto">
                <Animated type="slide-from-bottom">
                    <img src={homeAssets.founder1} className="w-fit px-[10px] md:pr-[10px] md:w-[500px] lg:w-[500px] rounded-md" />
                </Animated>
                <div className="lg:text-left">
                    <Animated type="slide-from-bottom" delay={0.4}>
                        <h2 className="text-[2em]/10 md:text-[2.5em] font-bold text-(--secondary-color) my-10 mb-3">
                            Varney S. Butler
                        </h2>
                        <p>President & Chief Executive Officer</p>
                    </Animated>
                    <div className="flex items-center mx-auto mt-5 w-fit lg:mx-0 gap-x-2">
                        <Animated type="slide-from-bottom" duration={0.3} className="flex items-center justify-center text-(--primary-color) text-[1em] text-center h-8 w-8 border-1 rounded-full cursor-pointer hover:bg-(--primary-color) hover:text-white duration-200">
                            <FontAwesomeIcon icon="fa-brands fa-facebook-f" />
                        </Animated>
                        <Animated type="slide-from-bottom" delay={0.3} duration={0.3} className="flex items-center justify-center text-(--primary-color) text-[1em] text-center h-8 w-8 border-1 rounded-full cursor-pointer hover:bg-(--primary-color) hover:text-white duration-200">
                            <FontAwesomeIcon icon="fa-brands fa-instagram" />
                        </Animated>
                        <Animated type="slide-from-bottom" delay={0.4} duration={0.3} className="flex items-center justify-center text-(--primary-color) text-[1em] text-center h-8 w-8 border-1 rounded-full cursor-pointer hover:bg-(--primary-color) hover:text-white duration-200">
                            <FontAwesomeIcon icon="fa-brands fa-linkedin-in" />
                        </Animated>
                        <Animated type="slide-from-bottom" delay={0.5} duration={0.3} className="flex items-center justify-center text-(--primary-color) text-[1em] text-center h-8 w-8 border-1 rounded-full cursor-pointer hover:bg-(--primary-color) hover:text-white duration-200">
                            <FontAwesomeIcon icon="fa-brands fa-twitter" />
                        </Animated>
                    </div>
                    <div className="flex items-center justify-center gap-x-5">
                        <Animated type="slide-from-bottom">
                            <button className="mt-8 bg-(--primary-color) whitespace-nowrap text-white text-[0.9em] md:text-[1.1em] px-8 py-4 rounded-lg shadow-md cursor-pointer hover:opacity-80 duration-200">
                                <FontAwesomeIcon icon="fa-solid fa-phone" className="mr-1" size="sm" /> Make A Call
                            </button>
                        </Animated>
                        <Animated type="slide-from-bottom" delay={0.3}>
                            <button className="mt-8 bg-(--secondary-color) whitespace-nowrap text-white text-[0.9em] md:text-[1.1em] px-8 py-4 rounded-lg shadow-md   cursor-pointer hover:opacity-80 duration-200">
                                Get Appointment
                            </button>
                        </Animated>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Founder;