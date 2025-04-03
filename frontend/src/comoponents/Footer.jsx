import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { homeAssets } from "../assets/assets";
import { useAnimation } from "../contexts/AnimationContext";

const Footer = () => {
    const { Animated } = useAnimation();
    return (
        <Animated delay={0.2} className="bg-(--secondary-color) text-white py-4 px-[10px]">
            <div className="my-10 grid sm:grid-cols-2 gap-10 lg:flex items-start lg:gap-30 mx-auto w-fit">
                <div>
                    <img src={homeAssets.logo_white} className="min-w-[250px] max-w-[250px] mb-6"/>
                    <p className="tracking-wider">Developing Solution For The Future</p>
                </div>
                <div>
                    <h3 className="text-[1.2em] font-medium mb-5">QUICK LINKS</h3>
                    <ul className="text-sm  ">
                        <li className="mb-2 tracking-wider font-light cursor-pointer">Home</li>
                        <li className="mb-2 tracking-wider font-light cursor-pointer">Services</li>
                        <li className="mb-2 tracking-wider font-light cursor-pointer">Colleges</li>
                        <li className="mb-2 tracking-wider font-light cursor-pointer">Contact</li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-[1.2em] font-medium mb-5">SERVICES</h3>
                    <ul className="text-sm  ">
                        <li className="mb-2 tracking-wider font-light">Educational Consulting</li>
                        <li className="mb-2 tracking-wider font-light">International Admission</li>
                        <li className="mb-2 tracking-wider font-light">Career Counselling</li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-[1.2em] font-medium mb-5">GET IN TOUCH</h3>
                    <div className="flex gap-5 items-center mt-3 text-[0.9em] font-light"><FontAwesomeIcon icon="fa-solid fa-location-dot" /> 9th Street Sinkor,1000 Monrovia 10 Liberia</div>
                        <div className="flex gap-5 items-center mt-3 text-[0.9em] font-light"><FontAwesomeIcon icon="fa-solid fa-phone" /> +917600300778 +231776530971</div>
                        <div className="flex gap-5 items-center mt-3 text-[0.9em] font-light"><FontAwesomeIcon icon="fa-solid fa-envelope" /> raqnalconsultancy@gmail.com</div>
                </div>
            </div>
            <div className="text-center mt-20">
                <div className="w-fit mx-auto flex items-center gap-x-2 my-5">
                    <span className="flex items-center justify-center text-[1em] text-center h-8 w-8 border-1 rounded-full cursor-pointer hover:bg-white hover:text-(--secondary-color) duration-200">
                        <FontAwesomeIcon icon="fa-brands fa-facebook-f" />
                    </span>
                    <span className="flex items-center justify-center text-[1em] text-center h-8 w-8 border-1 rounded-full cursor-pointer hover:bg-white hover:text-(--secondary-color) duration-200">
                        <FontAwesomeIcon icon="fa-brands fa-instagram" />
                    </span>
                    <span className="flex items-center justify-center text-[1em] text-center h-8 w-8 border-1 rounded-full cursor-pointer hover:bg-white hover:text-(--secondary-color) duration-200">
                        <FontAwesomeIcon icon="fa-brands fa-linkedin-in" />
                    </span>
                    <span className="flex items-center justify-center text-[1em] text-center h-8 w-8 border-1 rounded-full cursor-pointer hover:bg-white hover:text-(--secondary-color) duration-200">
                        <FontAwesomeIcon icon="fa-brands fa-twitter" />
                    </span>
                </div>
                <p className="text-[0.8em] text-center">© 2025 Raqnal Consultancy Inc. All rights reserved.</p>
            </div>
        </Animated>
    );
}

export default Footer;