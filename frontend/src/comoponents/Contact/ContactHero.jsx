import { useAnimation } from "../../contexts/AnimationContext";

const ContactHero = () => {
    const { Animated } = useAnimation();
    return (
        <div className="w-full h-[50vh]">
            <div className="absolute h-[65vh] inset-0 bg-[url('../src/assets/Contact/contact_hero_1.png')] bg-cover bg-center opacity-50"></div>
            <div className="flex flex-col items-center justify-start w-full z-10">
                <div className="relative md:max-w-6xl sm:w-full text-center px-[20px] mt-20">
                    <div className="md:max-w-2xl mx-auto">
                        <Animated type="slide-from-bottom" className="text-[1.8em]/10 md:text-[3em]/16 font-bold text-center text-(--secondary-color)">
                            Contact Us
                        </Animated>
                        <Animated type="slide-from-bottom" delay={0.4} className="text-[1.3em]/10 md:text-[2em] font-medium text-(--secondary-color) my-3">
                            Let’s Get in Touch
                        </Animated>
                        <Animated type="slide-from-bottom" delay={0.6} className="text-[0.9em] md:text-[1.1em]">Have questions or need guidance? We’re here to help you take the next step toward studying abroad. Reach out to us and let’s turn your dreams into reality.</Animated>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ContactHero;