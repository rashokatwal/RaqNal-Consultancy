import { servicesAssets } from "../../assets/assets";
import { useAnimation } from "../../contexts/AnimationContext";

const About = () => {
    const { Animated } = useAnimation()

    return (
        <div className="mt-5 mb-20">
            <div>
                <Animated type="slide-from-bottom" delay={0.2} className="flex justify-center">
                    <img src={servicesAssets.about} className="md:w-[760px] xl:w-[1200px] px-[20px] md:px-0 mb-10 sm:mb-15" />
                </Animated>
                <Animated type="slide-from-bottom" delay={0.4} className="mx-[20px] sm:text-center text-[1.8em]/9 md:text-[3em]/16 text-(--secondary-color) font-semibold mb-[30px]">Brief History of Foundation</Animated>
                <Animated type="slide-from-bottom" delay={0.6} className="md:w-[730px] xl:w-[1200px] mx-[20px] md:mx-auto">
                    <p>
                        <b>Raqnal Consultancy</b>, established by the forward-thinking Varney S. Butler and active since August 2022, is a testament to transcending limitations and the unwavering commitment to operational excellence.
                        <br />
                        <br />
                        As a dynamic and industrious professional, Butler's extensive international experience with various consultancies, coupled with a deep-rooted passion for humanitarian causes, laid the foundation for Raqnal Consultancy. Motivated by the desire to create a distinctive brand, Butler identified unmet needs critical for empowering Liberian youth to pursue educational opportunities beyond their borders.
                        <br />
                        <br />
                        Central to Butler's vision was the strategic focus on addressing the educational aspirations of Liberian youth. An instrumental initiative was the targeted approach towards the Study in India Government Scholarship. This endeavor resulted in numerous Liberian youths benefiting from Raqnal Consultancy's services, securing fully funded scholarships for academic pursuits in India. Consequently, Raqnal Consultancy has earned widespread recognition for its impactful contributions not only within Liberia but also extending to other countries.
                        <br />
                        <br />
                        At Raqnal, we steadfastly refuse to confine our scope solely to services. Instead, we continually strive to redefine industry standards by offering a diverse range of comprehensive services that cater to the distinct needs of our clients.
                    </p>
                </Animated>
            </div>
        </div>
    )
}

export default About;