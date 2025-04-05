import { servicesAssets } from "../../assets/assets";
import { useAnimation } from "../../contexts/AnimationContext";
import { servicesDetails } from "./servicesDetails";

const OurServices = () => {
    const { Animated } = useAnimation();
    return (
        <div className="mt-5 mb-20">
            <Animated type="slide-from-bottom" className="mx-[20px] text-center text-[1.8em]/9 md:text-[3em]/16 text-(--secondary-color) font-semibold mb-[100px]">Our Services</Animated>
            <div className="grid grid-cols-3 gap-x-20 gap-y-40 md:w-[730px] xl:w-[1200px] mx-auto">
                {
                    servicesDetails.map((service, index) => {
                        return (
                            <Animated type="slide-from-bottom" delay={index * 0.2} key={index}>
                                <div className="relative bg-(--background-color) shadow-sm border-1 border-[#9c9c9c3c] h-full p-[20px] before:content-[''] before:absolute before:-top-[20px] before:-left-[20px] before:w-20 before:h-30 before:bg-(--primary-color) before:opacity-50 before:z-[-10] after:content-[''] after:absolute after:-bottom-[20px] after:-right-[20px] after:w-20 after:h-30 after:bg-(--primary-color) after:opacity-20 after:z-[-10]">
                                    <img src={service.image} className="mb-5" />
                                    <h2 className="text-[1.2em] text-(--secondary-color) text-center font-bold mb-2">{service.title}</h2>
                                    <p className="text-center">{service.description}</p>
                                </div>
                            </Animated>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default OurServices;