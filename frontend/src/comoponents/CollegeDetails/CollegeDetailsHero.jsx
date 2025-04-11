import { useAnimation } from "../../contexts/AnimationContext";

const CollegeDetailsHero = () => {
    const { Animated } = useAnimation();
    
    return (
        <div className="w-full h-[40vh] min-h-fit">
            <div className="absolute h-[50vh] inset-0 bg-[url('../src/assets/Colleges/marwadi_cover.jpg')] bg-cover bg-center opacity-100"></div>
            {/* <div className="flex flex-col items-center justify-start w-full z-10">
                <div className="relative md:max-w-6xl sm:w-full text-center px-[20px] mt-20">
                    <div className="md:max-w-2xl mx-auto">
                        <Animated type="slide-from-bottom" className="text-[1.8em]/10 md:text-[3em]/16 font-bold text-center text-(--secondary-color)">
                            Colleges
                        </Animated>
                        <Animated type="slide-from-bottom" delay={0.4} className="text-[1.3em]/10 md:text-[2em] font-medium text-(--secondary-color) my-3">
                            Find the Right College for Your Future
                        </Animated>
                        <Animated type="slide-from-bottom" delay={0.6} className="text-[0.9em] md:text-[1.1em]">Discover top colleges and universities that match your passion and ambition. Take the next step towards building your dream career abroad.</Animated>
                    </div>
                    <Animated type="slide-from-bottom" delay={0.8} className="md:flex gap-2">
                        <input type="text" placeholder="Search College" className="bg-white outline-none shadow-md border-1 border-[#9c9c9c3c] rounded-md px-7 py-4 w-full mt-10"/>
                        <input type="text" placeholder="Location" className="bg-white outline-none shadow-md border-1 border-[#9c9c9c3c] rounded-md px-7 py-4 w-full mt-2 md:mt-10"/>
                        <button className="w-full md:w-fit mt-2 md:mt-10 bg-(--primary-color) text-white text-[0.9em] md:text-[1.1em] px-12 py-4 rounded-lg shadow-md hover:bg-(--secondary-color) cursor-pointer duration-200">
                            Search
                        </button>
                    </Animated>
                </div>
            </div> */}
        </div>
    )
}

export default CollegeDetailsHero;