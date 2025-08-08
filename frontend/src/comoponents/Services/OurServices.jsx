import { useAnimation } from "../../contexts/AnimationContext";
import { servicesDetails } from "./servicesDetails";

const OurServices = () => {
    const { Animated } = useAnimation();
    return (
        <div className="mt-5 mb-30">
            <Animated type="slide-from-bottom" className="mx-[20px] text-center text-[1.4em]/9 md:text-[2.5em]/16 text-(--secondary-color) font-semibold md:mb-[100px]">Our Services</Animated>
            <div className="grid md:grid-cols-2 xl:grid-cols-3 xl:w-[1200px] mx-[20px] xl:mx-auto my-15 gap-x-5 gap-y-5 md:gap-y-10">
                {
                    servicesDetails.map((service, index) => {
                        return (
                            <Animated type="slide-from-bottom" delay={index * 0.2} key={index}>
                                <div className="relative bg-(--background-color) shadow-xs border-1 m-5 border-[#bcbcbc3c] h-fit p-[20px] ">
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