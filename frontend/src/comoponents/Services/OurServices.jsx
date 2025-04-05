import { servicesAssets } from "../../assets/assets";
import { useAnimation } from "../../contexts/AnimationContext";
import { servicesDetails } from "./servicesDetails";

const OurServices = () => {
    const { Animated } = useAnimation();
    return (
        <div className="mt-5 mb-30">
            <Animated type="slide-from-bottom" className="mx-[20px] text-center text-[1.8em]/9 md:text-[3em]/16 text-(--secondary-color) font-semibold md:mb-[100px]">Our Services</Animated>
            <div className="grid md:grid-cols-2 xl:grid-cols-3 xl:w-[1200px] mx-[20px] xl:mx-auto my-15 gap-x-10 gap-y-10 md:gap-y-30">
                {
                    servicesDetails.map((service, index) => {
                        return (
                            <Animated type="slide-from-bottom" delay={index * 0.2} key={index}>
                                <div className="relative bg-(--background-color) shadow-sm border-1 m-5 border-[#9c9c9c3c] h-fit p-[20px] before:content-[''] before:absolute before:-top-[20px] before:-left-[20px] before:w-20 before:h-30 before:bg-(--primary-color) before:opacity-50 before:z-[-10] after:content-[''] after:absolute after:-bottom-[20px] after:-right-[20px] after:w-20 after:h-30 after:bg-(--primary-color) after:opacity-20 after:z-[-10]">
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