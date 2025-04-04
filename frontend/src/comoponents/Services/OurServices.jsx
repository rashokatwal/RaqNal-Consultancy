import { useAnimation } from "../../contexts/AnimationContext";

const OurServices = () => {
    const { Animated } = useAnimation();
    return (
        <div className="mt-5 mb-20">
            <Animated type="slide-from-bottom" className="mx-[20px] sm:text-center text-[1.8em]/9 md:text-[3em]/16 text-(--secondary-color) font-semibold mb-[100px]">Our Services</Animated>
            <div className="grid grid-cols-2 gap-x-50 md:w-[730px] xl:w-[1200px] mx-auto">
                <Animated type="slide-from-left" delay={0.2}>
                    <div className="relative bg-(--accent-color) p-[20px] before:content-[''] before:absolute before:-top-[20px] before:-left-[20px] before:w-20 before:h-30 before:bg-(--primary-color) before:opacity-50 before:z-[-10] after:content-[''] after:absolute after:-bottom-[20px] after:-right-[20px] after:w-20 after:h-30 after:bg-(--primary-color) after:opacity-50 after:z-[-10]">
                        <h2 className="text-[1.2em] text-(--secondary-color) text-center font-bold mb-2">
                            International Admission
                        </h2>
                        <p className="text-center">
                            Explore world-class education opportunities for Liberian students through our comprehensive international admission services. From personalized consultation to scholarship assistance, visa support, and test preparation, we guide students through every step of the application process. Elevate your educational journey with Raqnal Consultancy – your gateway to global learning.
                        </p>
                    </div>
                </Animated>
                <Animated type="slide-from-right" delay={0.4} className="">
                    <div className="relative bg-(--accent-color) p-[20px] before:content-[''] before:absolute before:-top-[20px] before:-left-[20px] before:w-20 before:h-30 before:bg-(--primary-color) before:opacity-50 before:z-[-10] after:content-[''] after:absolute after:-bottom-[20px] after:-right-[20px] after:w-20 after:h-30 after:bg-(--primary-color) after:opacity-50 after:z-[-10]">
                        <h2 className="text-[1.2em] text-(--secondary-color) text-center font-bold my-2">
                            Career Counselling
                        </h2>
                        <p className="text-center">
                            Empower your future with personalized career counseling. Our expert guidance helps you discover your strengths, align with suitable career paths, and navigate the academic and professional landscape with confidence. Explore a world of opportunities with Raqnal Consultancy's dedicated career counseling services.
                        </p>
                    </div>
                </Animated>
            </div>
        </div>
    )
}

export default OurServices;