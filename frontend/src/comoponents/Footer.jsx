import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { homeAssets } from "../assets/assets";
import { useAnimation } from "../contexts/AnimationContext";

const Footer = () => {
    const { Animated } = useAnimation();
    return (
        <Animated className="bg-(--secondary-color) text-(--background-color) py-4 px-[10px] border-t-0 border-[#9c9c9c] mt-20">
            <div className="w-fit mx-auto mt-10">
                <div className="text-center mb-10">
                    <img src={homeAssets.logo} className="min-w-[150px] max-w-[150px] mb-6 mx-auto"/>
                    <p className="tracking-wider font-light text-[0.8em] sm:text-[0.9em] md:mx-[200px]">
                        RaqNal Consultancy Liberia is a trusted educational consultancy dedicated to guiding students and professionals towards global opportunities. We offer services in international admissions, career counselling, IT education, medical care referrals, and IT solutions — helping individuals and organizations achieve their goals with expert support and reliable service.
                    </p>
                </div>
                <div>
                    <h3 className="text-[1.2em] font-normal mb-5 text-center">GET IN TOUCH</h3>
                    <div className="flex gap-5 items-center mt-3 text-[0.9em] font-normal justify-center"><FontAwesomeIcon icon="fa-solid fa-location-dot" /> 9th Street Sinkor,1000 Monrovia 10 Liberia</div>
                    <div className="flex gap-5 items-center mt-3 text-[0.9em] font-normal justify-center"><FontAwesomeIcon icon="fa-solid fa-phone" /> +91-7600300778, +231-776530971</div>
                    <div className="flex gap-5 items-center mt-3 text-[0.9em] font-normal justify-center"><FontAwesomeIcon icon="fa-solid fa-envelope" /> raqnalconsultancy@gmail.com</div>
                </div>
            </div>
            <div className="text-center mt-10">
                <div className="w-fit mx-auto flex items-center gap-x-2 my-5">
                    <span className="flex items-center justify-center text-[1em] text-center h-8 w-8 border-1 rounded-full cursor-pointer hover:bg-(--primary-color) hover:text-white duration-200">
                        <FontAwesomeIcon icon="fa-brands fa-facebook-f" />
                    </span>
                    <span className="flex items-center justify-center text-[1em] text-center h-8 w-8 border-1 rounded-full cursor-pointer hover:bg-(--primary-color) hover:text-white duration-200">
                        <FontAwesomeIcon icon="fa-brands fa-instagram" />
                    </span>
                    <span className="flex items-center justify-center text-[1em] text-center h-8 w-8 border-1 rounded-full cursor-pointer hover:bg-(--primary-color) hover:text-white duration-200">
                        <FontAwesomeIcon icon="fa-brands fa-linkedin-in" />
                    </span>
                    <span className="flex items-center justify-center text-[1em] text-center h-8 w-8 border-1 rounded-full cursor-pointer hover:bg-(--primary-color) hover:text-white duration-200">
                        <FontAwesomeIcon icon="fa-brands fa-twitter" />
                    </span>
                </div>
                <p className="text-[0.8em] font-light text-center">© 2025 Raqnal Consultancy Inc. All rights reserved.</p>
            </div>
        </Animated>
    );
}

export default Footer;